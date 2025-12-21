import React from 'react';

export default function IconGoogle({ className = '', children }) {
    return <i className={`material-symbols-outlined ${className}`}>{children}</i>;
}
