import { Link } from "react-router-dom";

function Navigation() {
    return (
        <div className="navigation">
              <Link>товар</Link>
            <Link> пользователи  </Link>
            <Link to='/'>Главная</Link>
            <Link to='/contacts'>Контакты</Link>
        </div>
    );
}

export default Navigation;