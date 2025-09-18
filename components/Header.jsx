export default function Header(props) {
    return(
        <header>
            <img src={props.src} alt={props.alt} />
            <h1>Meme Generator</h1>
        </header>
    )
}