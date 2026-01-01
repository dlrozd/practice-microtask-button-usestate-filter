import './App.css'
import {useState} from "react";
import {NewComponent} from "./NewComponent.tsx";

export type FilterType = 'Dollars' | 'Rubles' | 'All'

function App() {

    const [money, setMoney] = useState([
        {banknotes: 'Dollars', value: 100, number: ' a1234567890'},
        {banknotes: 'Dollars', value: 50, number: ' z1234567890'},
        {banknotes: 'Rubles', value: 100, number: ' w1234567890'},
        {banknotes: 'Dollars', value: 100, number: ' e1234567890'},
        {banknotes: 'Dollars', value: 50, number: ' c1234567890'},
        {banknotes: 'Rubles', value: 100, number: ' r1234567890'},
        {banknotes: 'Dollars', value: 50, number: ' x1234567890'},
        {banknotes: 'Rubles', value: 50, number: ' v1234567890'},
        {banknotes: 'Rubles', value: 50, number: ' v1234567890'},
        {banknotes: 'Rubles', value: 50, number: ' v1234567890'},
    ])

    const [filterMoney, setFilterMoney] = useState<FilterType>('All')

    let currentMoney = money

    if (filterMoney === 'Dollars') {
        currentMoney = money.filter(item => item.banknotes === 'Dollars')
    }
    if (filterMoney === 'Rubles') {
        currentMoney = money.filter(item => item.banknotes === 'Rubles')
    }

    const onClickHandler = (nameButton: FilterType) => {
        setFilterMoney(nameButton)
    }

    return (
        <>
            <NewComponent money={currentMoney} button={onClickHandler}/>
        </>
    )
}

export default App
