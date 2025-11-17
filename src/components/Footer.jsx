// alternative is to create a variable: which is inline styling
const styles = {
    color:'red',
    padding:'20px',
    backgroundColor:'black'
}

const Footer = () => {
    // return <p style={{color:'red',padding:'20px',backgroundColor:'black'}}>Copyright @2025</p>
    return <p style={styles}>Copyright @2025</p>
}

export default Footer