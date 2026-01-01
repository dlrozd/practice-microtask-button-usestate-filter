import type {FilterType} from "./App.tsx";

type Props = {
    money: { banknotes: string, value: number, number: string }[],
    button: (nameButton: FilterType) => void
}

export const NewComponent = (props: Props) => {
    return (
        <>
            <ul>
                {props.money.map((item, index) => {
                    return (
                        <li key={index}>
                            {item.banknotes}
                            {item.value}
                            {item.number}
                        </li>)
                })}
            </ul>
            <button onClick={() => props.button('All')}>All</button>
            <button onClick={() => props.button('Rubles')}>Rubles</button>
            <button onClick={() => props.button('Dollars')}>Dollars</button>
        </>
    )
}