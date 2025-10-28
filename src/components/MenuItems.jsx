function MenuItems(props){
    return(
        <ul>
            <li>
                <a href="index.html">{props.item1}</a>
            </li>
            <li>
                <a href="index.html">{props.item2}</a>
            </li>
            <li>
                <a href="index.html">{props.item4}</a>
            </li>
        </ul>
    )
}

export default MenuItems;