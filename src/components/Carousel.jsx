import ICON from '../constant/Icon';
import useCarousel from '../hook/carousel/useCarousel';
import IconGoogle from './IconGoogle';

export default function Carousel({ className, items }) {
    const { curentItems, nextItem, previousItem, curentRef } = useCarousel(items);

    return (
        <div className={`carousel ${className}`}>
            <div className="carousel__items flex">
                {curentItems.prev && <Item key={`item/${curentItems.indexs.prev}`} src={curentItems.prev} />}
                <Item ref={curentRef} key={`item/${curentItems.indexs.curent}`} src={curentItems.curent} />
                {curentItems.next && <Item key={`item/${curentItems.indexs.next}`} src={curentItems.next} />}
            </div>
            {items.length > 1 ? <Control prev={previousItem} indicators={{ curent: curentItems.indexs.curent + 1, length: items.length }} next={nextItem} /> : null}
        </div>
    );
}
function Control({ next, prev, indicators = { curent: 0, length: 0 } }) {
    return (
        <div className="carousel__control grid grid--8r grid--8c ">
            <IconGoogle onClick={prev} className="carousel__control__prev carousel__control__nav">
                {ICON.ARROW_LEFT}
            </IconGoogle>
            <Indicators current={indicators.curent} length={indicators.length} />
            <IconGoogle onClick={next} className="carousel__control__next carousel__control__nav">
                {ICON.ARROW_RIGHT}
            </IconGoogle>
        </div>
    );
}
function Indicators({ current, length }) {
    return (
        <div className="carousel__control__indicators">
            {current}/{length}
        </div>
    );
}
function Item({ ref, src, alt }) {
    return (
        <div ref={ref} className="carousel__items__item">
            <img src={src} alt={alt} />
        </div>
    );
}
