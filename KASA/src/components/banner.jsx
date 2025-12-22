import aplymodifier from '../function/aplyModifier';

export default function Banner({ children, className = '', classModifier = [], img = { src: '', alt: '' } }) {
    return (
        <div className={`banner flex flex--centre-content flex--centre-item ${className} ${aplymodifier('banner', classModifier)}`}>
            <img className={`banner__img  ${aplymodifier('banner__img', classModifier)}`} src={img.src} alt={img.alt} />
            <div className={`banner__text ${aplymodifier('banner__text', classModifier)}`}>{children}</div>
        </div>
    );
}
