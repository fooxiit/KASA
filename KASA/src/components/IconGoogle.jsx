import React from 'react';

export default function IconGoogle({ className = '', children, ...restProps }) {
    return (
        <i onClick={restProps.onClick} className={`material-symbols-outlined icon ${className}`}>
            {children}
        </i>
    );
}
