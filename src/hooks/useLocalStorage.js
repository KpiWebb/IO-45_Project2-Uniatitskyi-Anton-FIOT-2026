import { useState, useEffect } from 'react';

export default function useLocalStorage(
    key,
    initialValue,
    validate = () => true
) {
    const [value, setValue] = useState(() => {
        try {
            const storedValue = localStorage.getItem(key);

            if (storedValue === null) {
                return initialValue;
            }

            const parsedValue = JSON.parse(storedValue);

            return validate(parsedValue)
                ? parsedValue
                : initialValue;
        } catch (error) {
            console.warn('Failed to read localStorage:', error);

            return initialValue;
        }
    });

    useEffect(() => {
        try {
            localStorage.setItem(
                key,
                JSON.stringify(value)
            );
        } catch (error) {
            console.warn('Failed to write localStorage:', error);
        }
    }, [key, value]);

    return [value, setValue];
}