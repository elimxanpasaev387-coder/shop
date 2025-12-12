import { Link } from "react-router-dom";

function NotFound() {
    return (
        <div>
            Страница не найдена
            <Link to='/'>На главную</Link>
        </div>
    );
}

export default NotFound;