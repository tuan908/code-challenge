# Task

List out the computational inefficiencies and anti-patterns found in the code block below.

1. This code block uses
    1. ReactJS with TypeScript.
    2. Functional components.
    3. React Hooks
2. You should also provide a refactored version of the code, but more points are awarded to accurately stating the issues and explaining correctly how to improve them.

```tsx
interface WalletBalance {
  currency: string;
  amount: number;
}
interface FormattedWalletBalance {
  currency: string;
  amount: number;
  formatted: string;
}

interface Props extends BoxProps {

}
const WalletPage: React.FC<Props> = (props: Props) => {
  const { children, ...rest } = props;
  const balances = useWalletBalances();
  const prices = usePrices();

	const getPriority = (blockchain: any): number => {
	  switch (blockchain) {
	    case 'Osmosis':
	      return 100
	    case 'Ethereum':
	      return 50
	    case 'Arbitrum':
	      return 30
	    case 'Zilliqa':
	      return 20
	    case 'Neo':
	      return 20
	    default:
	      return -99
	  }
	}

  const sortedBalances = useMemo(() => {
    return balances.filter((balance: WalletBalance) => {
		  const balancePriority = getPriority(balance.blockchain);
		  if (lhsPriority > -99) {
		     if (balance.amount <= 0) {
		       return true;
		     }
		  }
		  return false
		}).sort((lhs: WalletBalance, rhs: WalletBalance) => {
			const leftPriority = getPriority(lhs.blockchain);
		  const rightPriority = getPriority(rhs.blockchain);
		  if (leftPriority > rightPriority) {
		    return -1;
		  } else if (rightPriority > leftPriority) {
		    return 1;
		  }
    });
  }, [balances, prices]);

  const formattedBalances = sortedBalances.map((balance: WalletBalance) => {
    return {
      ...balance,
      formatted: balance.amount.toFixed()
    }
  })

  const rows = sortedBalances.map((balance: FormattedWalletBalance, index: number) => {
    const usdValue = prices[balance.currency] * balance.amount;
    return (
      <WalletRow
        className={classes.row}
        key={index}
        amount={balance.amount}
        usdValue={usdValue}
        formattedAmount={balance.formatted}
      />
    )
  })

  return (
    <div {...rest}>
      {rows}
    </div>
  )
}
```

# Solution

## Issue #1: Undefined Variable

### Problematic Code
```typescript
const balancePriority = getPriority(balance.blockchain);
if (lhsPriority > -99) {  // ❌ lhsPriority doesn't exist
```

### Explain
`balancePriority` is declared but referenced `lhsPriority`. TypeScript won't catch this unless strict mode is on. Causes immediate runtime crash.

### Fixes
```typescript
// ✅ Use the correct variable
const balancePriority = getPriority(balance.blockchain);
if (balancePriority > -99 && balance.amount > 0) {
  return true;
}
return false;
```

### Further Enhancement
```typescript
// Even cleaner - single expression
return balances.filter((balance) => {
  const priority = getPriority(balance.blockchain);
  return priority > -99 && balance.amount > 0;
});
```

---

## Issue #2: Inverted Logic

### Problematic Code
```typescript
if (balancePriority > -99) {
  if (balance.amount <= 0) {
    return true;  // ❌ Keeping negative/zero amounts
  }
}
return false;  // ❌ Filtering out positive amounts
```

### Explain
The filter keeps balances with `amount <= 0` and removes positive amounts. Result: empty screen or showing $0 balances only.

### Fixes
```typescript
// ✅ Correct logic
return balancePriority > -99 && balance.amount > 0;
```

### Further Enhancement
```typescript
// Add dust filter to hide tiny amounts
const MIN_AMOUNT = 0.01;
return priority > -99 && balance.amount > MIN_AMOUNT;
```

---

## Issue #3: Wrong Array Used

### Problematic Code
```typescript
const formattedBalances = sortedBalances.map((balance) => ({
  ...balance,
  formatted: balance.amount.toFixed()
}));

// ❌ Using sortedBalances instead of formattedBalances
const rows = sortedBalances.map((balance: FormattedWalletBalance) => (
  <WalletRow formattedAmount={balance.formatted} />  // undefined!
));
```

### Explain
`formattedBalances` was created but never use it. Then `sortedBalances` was casted as `FormattedWalletBalance`. The `formatted` property doesn't exist, so WalletRow gets `undefined`.

### Fixes
```typescript
// ✅ Use the correct array
const rows = formattedBalances.map((balance) => (
  <WalletRow formattedAmount={balance.formatted} />
));
```

### Further Enhancement
```typescript
// Combine everything into one useMemo to avoid extra iterations
const rows = useMemo(() => {
  return balances
    .filter(balance => getPriority(balance.blockchain) > -99 && balance.amount > 0)
    .sort((a, b) => getPriority(b.blockchain) - getPriority(a.blockchain))
    .map(balance => (
      <WalletRow
        key={balance.currency}
        formattedAmount={balance.amount.toFixed()}
        usdValue={prices[balance.currency] * balance.amount}
      />
    ));
}, [balances, prices]);
```

---

## Issue #4: Missing Type Property

### Problematic Code
```typescript
interface WalletBalance {
  currency: string;
  amount: number;
  // ❌ blockchain missing but used everywhere
}

getPriority(balance.blockchain);  // TypeScript error
```

### Explain
`WalletBalance` doesn't include `blockchain` property, but the Problematic Code uses it. With strict TypeScript, this won't compile. Without strict mode, `balance.blockchain` is `undefined`.

### Fixes
```typescript
// ✅ Add the missing property
interface WalletBalance {
  currency: string;
  amount: number;
  blockchain: string;
}
```

### Further Enhancement
```typescript
// Use enum for type safety
enum Blockchain {
  Osmosis = 'Osmosis',
  Ethereum = 'Ethereum',
  Arbitrum = 'Arbitrum',
  Zilliqa = 'Zilliqa',
  Neo = 'Neo'
}

interface WalletBalance {
  currency: string;
  amount: number;
  blockchain: Blockchain;  // Now type-safe
}
```

---

## Issue #5: Incomplete Comparator

### Problematic Code
```typescript
.sort((lhs, rhs) => {
  if (leftPriority > rightPriority) return -1;
  else if (rightPriority > leftPriority) return 1;
  // ❌ Missing return for equal case
});
```

### Explain
When priorities are equal, `undefined` is returned. JavaScript sort is unstable with undefined returns - same input can give different output across runs.

### Fixes
```typescript
// ✅ Add the missing case
.sort((lhs, rhs) => {
  if (leftPriority > rightPriority) return -1;
  else if (rightPriority > leftPriority) return 1;
  else return 0;
});
```

### Further Enhancement
```typescript
// Cleaner - arithmetic comparison
.sort((lhs, rhs) =>
  getPriority(rhs.blockchain) - getPriority(lhs.blockchain)
);

// With tiebreaker
.sort((lhs, rhs) => {
  const diff = getPriority(rhs.blockchain) - getPriority(lhs.blockchain);
  return diff !== 0 ? diff : rhs.amount - lhs.amount;
});
```

---

## Issue #6: Wrong Dependencies

### Problematic Code
```typescript
const sortedBalances = useMemo(() => {
  return balances.filter(...).sort(...);
  // prices never used
}, [balances, prices]);  // ❌ prices triggers unnecessary recalc
```

### Explain
`prices` was included in dependencies but never use it in the computation. If prices update every second, it will re-sorting every second for no reason.

### Fixes
```typescript
// ✅ Remove unused dependency
}, [balances]);
```

### Further Enhancement
```typescript
// If you need prices, use them in the same memo
const enrichedBalances = useMemo(() => {
  return balances
    .filter(b => getPriority(b.blockchain) > -99 && b.amount > 0)
    .sort((a, b) => getPriority(b.blockchain) - getPriority(a.blockchain))
    .map(b => ({
      ...b,
      formatted: b.amount.toFixed(2),
      usdValue: (prices[b.currency] ?? 0) * b.amount
    }));
}, [balances, prices]);  // Now prices IS used
```

---

## Issue #7: Index as Key

### Problematic Code
```typescript
const rows = sortedBalances.map((balance, index) => (
  <WalletRow key={index} />  // ❌ Breaks React reconciliation
));
```

### Explain
When list order changes, React thinks `index=0` is the same component. This breaks animations, loses focus states, and causes wrong data to appear in inputs.

**Real scenario:** User types in ETH input → BTC gets removed → React reuses the component → user's input now appears in ADA field.

### Fixes
```typescript
// ✅ Use stable unique identifier
<WalletRow key={balance.currency} />
```

### Further Enhancement
```typescript
// If currency isn't unique (multiple wallets per currency)
interface WalletBalance {
  id: string;  // Unique ID from backend
  // ...
}

<WalletRow key={balance.id} />

// Or composite key
<WalletRow key={`${balance.blockchain}-${balance.currency}`} />
```

---

## Complete Fixed Version

```typescript
// types.ts
enum Blockchain {
  Osmosis = 'Osmosis',
  Ethereum = 'Ethereum',
  Arbitrum = 'Arbitrum',
  Zilliqa = 'Zilliqa',
  Neo = 'Neo'
}

interface WalletBalance {
  id: string;
  currency: string;
  amount: number;
  blockchain: Blockchain;
}

// WalletPage.tsx
const PRIORITY: Record<Blockchain, number> = {
  [Blockchain.Osmosis]: 100,
  [Blockchain.Ethereum]: 50,
  [Blockchain.Arbitrum]: 30,
  [Blockchain.Zilliqa]: 20,
  [Blockchain.Neo]: 20,
};

const WalletPage: React.FC<Props> = (props) => {
  const { ...rest } = props;
  const balances = useWalletBalances();
  const prices = usePrices();

  const getPriority = (blockchain: Blockchain) =>
    PRIORITY[blockchain] ?? -99;

  const rows = useMemo(() => {
    return balances
      .filter(b => getPriority(b.blockchain) > -99 && b.amount > 0)
      .sort((a, b) => getPriority(b.blockchain) - getPriority(a.blockchain))
      .map(balance => {
        const usdValue = (prices[balance.currency] ?? 0) * balance.amount;
        return (
          <WalletRow
            key={balance.id}
            amount={balance.amount}
            usdValue={usdValue}
            formattedAmount={balance.amount.toFixed(2)}
          />
        );
      });
  }, [balances, prices]);

  return <div {...rest}>{rows}</div>;
};
```