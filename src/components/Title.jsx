function Title(props){
    //return(<h1>My Title Component</h1>)
    //return(<h1 style={headingStyle}>{props.titleName}</h1>)
    return(<h1 style={{ textAlign: 'left' }}>{props.titleName}</h1>)
}

const headingStyle = {
    color: 'blue',
}

export default Title;