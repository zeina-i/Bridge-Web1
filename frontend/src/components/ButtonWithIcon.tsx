type ButtonWithIconProps = {
    icon: string
    text: string
    BGcolor: string
    color: string
    onClick?: () => void
}

const ButtonWithIcon = ({ icon, text, BGcolor, color, onClick }: ButtonWithIconProps) => {
    return (
        <button
            className="flex items-center px-4 py-2 rounded-lg cursor-pointer hover:brightness-125 active:scale-95"
            style={{ backgroundColor: BGcolor, color: color }}
            onClick={onClick}
            type="button"
        >
            <span className="material-symbols-outlined">{icon}</span>{text}
        </button>
    )
}
export default ButtonWithIcon;
