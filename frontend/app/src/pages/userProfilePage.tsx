
import { useState } from 'react'
interface Address {
    id: number
    label: string
    line1: string
    line2: string
}
function userProfilePage(){

    const [name] = useState('Rahul Sharma')
    const [email] = useState('rahul@example.com')
    const [mobile] = useState('9876543210')

    const [addresses] = useState<Address[]>([
        { id: 1, label: 'Home', line1: 'Flat 12, Sai Residency, FC Road', line2: 'Shivajinagar, Pune – 411005' },
        { id: 2, label: 'College', line1: 'Room 204, Lotus Hostel, Law College Road', line2: 'Erandwane, Pune – 411004' },
    ])
    
    return(
  <div>
    {/* ===== NAVBAR: logo left, links right ===== */}
    <header>
        <div>VFeed</div>
        <nav>
            <a href="#">Home</a>
            <a href="#">Nearby Restaurants</a>
            <a href="#">About</a>
            <a href="#">My Orders</a>
            <a href="#">Profile</a>
        </nav>
    </header>

    {/* ===== PAGE BODY ===== */}
    <main>
        {/* heading */}
        <div>
            <h1>My Profile</h1>
            <p>Your personal details and saved delivery addresses.</p>
        </div>

        {/* two columns: left card + right card */}
        <div>
            {/* ----- LEFT CARD: personal information ----- */}
            <section>
                <h2>Personal information</h2>
                <p>Your details are shown in read-only mode.</p>

                <div>
                    <label>Name</label>
                    <input type="text" value={name} readOnly />
                </div>

                <div>
                    <label>Email</label>
                    <input type="email" value={email} readOnly />
                </div>

                <div>
                    <label>Mobile</label>
                    <input type="tel" value={mobile} readOnly />
                </div>

                {/* row 1: two buttons side by side */}
                <div>
                    <button>Edit Profile</button>
                    <button>Change Password</button>
                </div>

                {/* row 2: logout on its own line */}
                <div>
                    <button>Logout</button>
                </div>
            </section>

            {/* ----- RIGHT CARD: saved addresses ----- */}
            <section>
                {/* header row: title left, button right */}
                <div>
                    <h2>Saved Addresses</h2>
                    <button>Add Address</button>
                </div>

                {/* one box per address */}
                {addresses.map(address => (
                    <div key={address.id}>
                        {/* left: address text */}
                        <div>
                            <h3>{address.label}</h3>
                            <p>{address.line1}</p>
                            <p>{address.line2}</p>
                        </div>

                        {/* right: buttons */}
                        <div>
                            <button>Edit</button>
                            <button>Delete</button>
                        </div>
                    </div>
                ))}
            </section>
        </div>
    </main>
</div>                          
 )
}
export default userProfilePage;