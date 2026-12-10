import { LuUser } from "react-icons/lu";

const NewUsers = () => {
    const newUsers = [
        { id: 1, name: 'Negin.hmi123' },
        { id: 2, name: 'H.hmi123' },
        { id: 3, name: 'DMGH.hmi123' },
    ]
    return (
        <div className="w-full flex h-[220px] justify-center items-center">
            <div className="w-[95%] flex flex-col h-[200px] justify-between">
                {newUsers.map(userItem => {
                    return (
                        <div key={userItem.id} className="w-full h-14 bg-[#FAFCFF] rounded-2xl shadow-md flex justify-center items-center">
                            <div className="w-[98%] flex gap-2 items-center">
                                <div className="rounded-2xl border w-10 h-10 flex justify-center items-center">
                                    <LuUser className="w-4 h-4 text-[#1C1C22]" />
                                </div>
                                <p>کاربر جدید “{userItem.name}” ثبت نام شده است.</p>
                            </div>
                        </div>
                    )
                })}

            </div>
        </div>
    )
}

export default NewUsers;