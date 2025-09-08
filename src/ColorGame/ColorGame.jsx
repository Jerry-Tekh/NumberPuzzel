import React from 'react'
import style from './ColorGame.module.css'
import { Button } from './ColorButton'

const generateAllNewDies = () => {

    const allDies = []
    for (let i = 0; i < 8; i++) {
        let dieNum = Math.floor(Math.random() * 6) + 1
        allDies.push(
            {
                value: dieNum,
                isHeld: false,
                id: i + 1,
            }
        )
    }

    return allDies
}


const MainGameComp = () => {

    const [ranNum, setRanNum] = React.useState(generateAllNewDies())


    const holDBtn = (id) => {

        if (ranNum.every(num => num.isHeld) && ranNum.every(num => num.value === ranNum[0].value)) {
            alert("You won the game")
            console.log("You won the game");
            setRanNum(generateAllNewDies())
            return
        }

        setRanNum(
            () => {
                return ranNum.map(
                    (button) => {
                        return (button.id === id ? { ...button, isHeld: !button.isHeld }
                            : button)
                    }
                )
            }
        )
        console.log(`the number click is having an id of ${id}`);
    }


    const rollNum = () => {
        setRanNum(
            (ranNum) =>
                ranNum.map(button =>
                    !button.isHeld ?
                        { ...button, value: Math.floor(Math.random() * 6) + 1 } : button

                )

        )
    }




    return (
        <main className={style.mainContainer}>
            <div className={style.container}>
                <div>
                    <h3>NUM PUZZLE</h3>
                    <p>Roll to pick each number that ae similar, ,repeat until all number chosen are the same</p>
                </div>
                <div className={style.btnContainer}>

                    {ranNum.map(
                        (Num) => {
                            return (
                                <Button
                                    key={Num.id}
                                    value={Num.value}
                                    className={Num.isHeld ? style.btnHeld : style.btnNotHeld}
                                    hold={() => holDBtn(Num.id)}
                                />
                            )
                        }
                    )}
                </div>

                <button className={style.BtnRoll} onClick={rollNum}>Roll</button>
            </div>
        </main>
    )
}

export { MainGameComp }