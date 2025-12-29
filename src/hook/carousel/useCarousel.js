import { useEffect, useRef, useState } from 'react';

function useCarousel(items) {
    const [curentItems, setCurentItems] = useState({ indexs: getIndexs(0, items.length), prev: null, curent: items[0], next: null });
    const curentRef = useRef();
    useEffect(() => {
        if (curentRef && curentRef.current) {
            curentRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });

    function nextItem() {
        setCurentItems((curent) => getItems(arrayRangeIndex(items.length, curent.indexs.curent + 1), items));
    }

    function previousItem() {
        setCurentItems((curent) => getItems(arrayRangeIndex(items.length, curent.indexs.curent - 1), items));
    }

    return { curentItems, previousItem, nextItem, curentRef };
}

function arrayRangeIndex(length, index) {
    if (index > 0 && index < length) return index;
    if (index < 0) return length + (index % length);
    return index % length;
}

function getItems(index, items) {
    const indexs = getIndexs(index, items.length);
    return { indexs, prev: items[indexs.prev], curent: items[indexs.curent], next: items[indexs.next] };
}

function getIndexs(index, length) {
    return { prev: arrayRangeIndex(length, index - 1), curent: arrayRangeIndex(length, index), next: arrayRangeIndex(length, index + 1) };
}

export default useCarousel;
