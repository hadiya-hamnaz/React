import './Card'

function Card() {

    const name="HAFSA";
    const age=20 ;              

    return (

    <div style={{

        width: "250px",
        backgroundColor: "gray",
        borderRadius: "10px",
        textAlign: "center",
        padding: "20px",
        color: "white",
        margin:"auto"


    }}>
            <img src=
                "https://static.vecteezy.com/system/resources/previews/014/194/198/original/avatar-icon-human-a-person-s-badge-social-media-profile-symbol-the-symbol-of-a-person-vector.jpg"
            alt="img"
            style={{

            width: "120px",
            height: "120px",
            borderRadius: "50%"

            }}/>
            <h2>
                {name}
            </h2>
            <h3>
                {age}
            </h3>
            <p> bca student and a makeup artist</p>

    </div>
)

}

export default Card