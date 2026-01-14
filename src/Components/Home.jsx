import image from "../assets/sac-de-farine.webp"
export function Home(){
    const myStyle={
        backgroundImage:
        `url(${image})`,
        backgroundSize:
        'cover',
        backgroundPosition:
        'center',
        backgroundRepeat:
        'no-repeat',
        height:'150vh',
        fontSize:
        '20px',
    };
    return(
        <div className="container">
        <div 
        style={myStyle}>
            <h1>Bienvenue chez les Snacks de Samy</h1>
            <h3> Le Snack qui fait sourire meme en plein cours.</h3>
            <h3>Croque,croque et la jounée sera plus douce!</h3>
    
        </div>
        </div>
    )
}