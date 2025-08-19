export const Article = ({ title,body,  id }) => {
    
    
    return (
        <>
        <section id={id}>
                <h2>{title}</h2>
                <p>{body }</p>
         </section>
        </>
    )
}