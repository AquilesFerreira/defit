const cardPlanos = ({ image, tag, color, title, description, icons }) => {
    const listaIcons = Array.isArray(icons) ? icons : [icons];
    
    // Gera os elementos de ícone sem usar .map()
    const iconElements = [];
    for (let i = 0; i < listaIcons.length; i++) {
        const icon = listaIcons[i];
        iconElements.push(
            <div className="icon-item">
                <div className="icon-circle">
                    <img src={icon} style={{ width: '100%', height: '100%' }} />
                </div>
            </div>
        );
    }
       
    return (
        <div className="plan-card">
            <div className="plan-image">
                <img src={image} alt={title} />
            </div>

            <div className="plan-info">
                <span className="plan-tag" style={{ backgroundColor: color }}>
                    {tag}
                </span>

                <h3>{title}</h3>
                <p>{description}</p>

                <div className="plan-icons">
                    {iconElements}
                </div>
            </div>
        </div>
    )

}


export default cardPlanos;