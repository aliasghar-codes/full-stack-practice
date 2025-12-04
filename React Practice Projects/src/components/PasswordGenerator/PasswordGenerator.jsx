import React, { useState, useRef, useCallback, useEffect } from 'react'
import { MdEmojiSymbols } from "react-icons/md";
import { GoNumber } from "react-icons/go";
import "./PasswordGenerator.css"

const PasswordGenerator = () => {
    const [password, setPassword] = useState("");
    const [numbersAllowed, setNumbersAllowed] = useState(false);
    const [specialCharactersAllowed, setSpecialCharactersAllowed] = useState(false);
    const [length, setLength] = useState(8);

    const passwordRef = useRef();

    const generatePassword = useCallback(() => {
        let allCharacters = "abcdefghijklmnopqurstuvwxyzABCDEFGHIJKLMNOPQURSTUVWXYZ";
        let newPassword = "";

        if (numbersAllowed) allCharacters += "1234567890";
        if (specialCharactersAllowed) allCharacters += `!"#$%&'()*+,-./:;<=>?@[\]^_{|}~±÷×√∑∞≠≈≤≥€£¥₹₣₩©®™•♪♠♥♦♣☺☹☀☃☎✈✉⚠✂✒✭♻⌘⌥⌫↔↑↓←→`;

        for (let i = 0; i < length; i++) {
            const randomChar = Math.floor(Math.random() * allCharacters.length);

            newPassword += allCharacters.charAt(randomChar);
        }

        setPassword(newPassword);
    }, [numbersAllowed, specialCharactersAllowed, length, setPassword])

    const handleCopy = useCallback(() => {
        window.navigator.clipboard.writeText(password);
        passwordRef.current.select();
    }, [password])

    useEffect(() => {
        generatePassword();
    }, [length, numbersAllowed, specialCharactersAllowed])


    return (
        <div className='project-container'>
            <div className="main-container">
                <h3>Password Generator</h3>
                <p>Generated Password</p>
                <div>
                    <input type="text"
                        ref={passwordRef}
                        readOnly
                        value={password}
                    />
                    <button onClick={handleCopy}>Copy</button>
                </div>
                <p>
                    Password Length {length}
                </p>
                <input type="range"
                    min={6}
                    max={99}
                    value={length}
                    onChange={e => setLength(e.target.value)}
                />
                <div className="extra-features">
                    <div>
                        <GoNumber />
                        <span>Numbers</span>
                    </div>
                    <input type="checkbox"
                        onChange={() => setNumbersAllowed(prev => !prev)}
                    />
                </div>
                <div className="extra-features">
                    <div>
                        <MdEmojiSymbols />
                        <span>Special Characters</span>
                    </div>
                    <input type="checkbox"
                        onChange={() => setSpecialCharactersAllowed(prev => !prev)}
                    />
                </div>
            </div>
        </div>
    )
}

export default PasswordGenerator