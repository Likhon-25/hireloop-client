import {getUsers} from "@/lib/api/user";

const AdminUsersPAge =async () => {
    const users = await getUsers(); 
    console.log(users);
    return (
        <div>
            
        </div>
    );
};

export default AdminUsersPAge;