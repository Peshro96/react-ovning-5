import type { CardProps } from "../types/card.types";

function Card({ title, children, bgColor = '#f4f4f4' }: CardProps) {
    return (
        <div style={{ backgroundColor: bgColor, padding: '16px', borderRadius: '8px', margin: '12px 0' }}>
            <h2>{title}</h2>
            {children}
        </div>
    )
}

export default Card