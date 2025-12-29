import { Link, useParams } from 'react-router';
import { STRING } from '../constant/String';

export default function Error() {
    const { errorStatus = '404' } = useParams();
    return (
        <div className="error flex flex--column flex--centre-item flex--centre-content">
            {errorStatus && <h1 className="error__status">{errorStatus}</h1>}
            <h2 className="error__message">{getErrorMessage(errorStatus)}</h2>
            <Link className="error__home" to={'/'}>
                {STRING.FR.BACK_TO_HOME}
            </Link>
        </div>
    );
}

function getErrorMessage(status) {
    switch (status) {
        case '404':
            return STRING.FR.ERROR[404];
        default:
            return STRING.FR.ERROR.DEFAULT;
    }
}
