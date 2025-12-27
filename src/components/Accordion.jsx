import React, { Activity } from 'react';
import IconGoogle from './IconGoogle';
import ICON from '../constant/Icon';
import useAccordion from '../hook/accordion/useAccordion';

export default function Accordion({ titel, initialState = false, children }) {
    const [isOpen, toogle] = useAccordion(initialState);

    return (
        <div className={`accordion flex flex--column ${isOpen ? 'accordion--open' : ''}`}>
            <div className="accordion__header flex flex--space-betweend">
                <span className="accordion__title">{titel}</span>
                <IconGoogle className={`accordion__icon ${isOpen ? 'accordion__icon--open' : ''}`} onClick={toogle}>
                    {ICON.ARROW_UP}
                </IconGoogle>
            </div>

            <Activity mode={isOpen ? 'visible' : 'hidden'}>
                <div className={`accordion__body ${isOpen ? 'accordion__body--open' : ''}`}>
                    <div className="accordion__body__content">{children}</div>
                </div>
            </Activity>
        </div>
    );
}
