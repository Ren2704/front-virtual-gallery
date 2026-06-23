import './Background.css';

function Background({children}) {
    return (
        <>
            <div className="bg-circle circle-1"></div>
            <div className="bg-circle circle-2"></div>
            {children}
        </>
    );
}

export default Background;
