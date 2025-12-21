import { useState } from 'react';
/**
 *
 * @param {boolean} initialState
 * @returns
 */
function useAccordion(initialState = false) {
    const [isOpen, setIsOpen] = useState(initialState);
    function toogle() {
        setIsOpen((prev) => !prev);
    }
    return [isOpen, toogle];
}

export default useAccordion;
