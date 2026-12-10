interface propsValue {
    cardImg : string;
}
const CircleCard = (props : propsValue) => {
    return (
        <div className='w-[170px] h-[170px] bg-[#FAFCFF] rounded-[100px] shadow-black shadow-xs flex items-center justify-center'>
            <img src={props.cardImg} alt="" className='w-[160px] hover:w-[150px] h-[160px] hover:h-[150px] ' />
        </div>
    )
}

export default CircleCard;