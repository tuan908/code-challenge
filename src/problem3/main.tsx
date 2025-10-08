import type { FC } from "react";
import { useMemo } from "react";
import { WalletRow } from "./components/wallet-row";
import { usePrices } from "./hooks/use-prices";
import { useWalletBalances } from "./hooks/use-wallet-balances";
import { getPriority } from "./lib/get-priority";
import type { BoxProps } from "./types";

interface Props extends BoxProps {}

const WalletPage: FC<Props> = (props) => {
	const { children, ...rest } = props;
	const balances = useWalletBalances();
	const prices = usePrices();

	const sortedBalances = useMemo(() => {
		return balances
			.filter((balance) => {
				const priority = getPriority(balance.blockchain);
				return priority > -99 && balance.amount > 0;
			})
			.sort((a, b) => getPriority(b.blockchain) - getPriority(a.blockchain));
	}, [balances]);

	const rows = useMemo(() => {
		return sortedBalances.map((balance) => {
			const formattedAmount = balance.amount.toFixed();
			const usdValue = prices[balance.currency] * balance.amount;

			return (
				<WalletRow
					className={classes.row}
					key={`${balance.blockchain}-${balance.currency}`}
					amount={balance.amount}
					usdValue={usdValue}
					formattedAmount={formattedAmount}
				/>
			);
		});
	}, [sortedBalances, prices]);

	return <div {...rest}>{rows}</div>;
};

export default WalletPage;
