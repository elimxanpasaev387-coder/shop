import Navigation from "./Navigation";

function Container({ children }) {
    return (
        <>
            <Navigation />
             
            <div className="container">
                {children}
            </div>
        </>
    );
}

export default Container;