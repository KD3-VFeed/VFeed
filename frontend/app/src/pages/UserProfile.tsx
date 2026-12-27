import { useState } from 'react'
import Navbar from '../components/AdminNavbar'

interface Address {
    id: number
    label: string
    line1: string
    line2: string
}

// repeated class names kept in one place so the JSX stays readable
const inputClass = 'input w-full h-10 px-3 text-base bg-white border-[#e6e2da] rounded-lg focus:outline-none'
const inputEditingClass = 'input w-full h-10 px-3 text-base bg-white border-[#1f5c45] rounded-lg focus:outline-none'
const primaryBtn = 'btn h-10 min-h-0 px-4 text-base font-normal text-white bg-[#1f5c45] border-[#1f5c45] rounded-lg shadow-none'
const outlineBtn = 'btn h-10 min-h-0 px-4 text-base font-normal text-[#1f5c45] bg-white border-[#e6e2da] rounded-lg shadow-none'
const dangerBtn = 'btn h-10 min-h-0 px-4 text-base font-normal text-[#b42318] bg-white border-[#f3d6d3] rounded-lg shadow-none'
const smallOutlineBtn = 'btn h-9 min-h-0 px-3 text-sm font-normal text-[#1f5c45] bg-white border-[#e6e2da] rounded-lg shadow-none'
const smallDangerBtn = 'btn h-9 min-h-0 px-3 text-sm font-normal text-[#b42318] bg-white border-[#f3d6d3] rounded-lg shadow-none'
const smallPrimaryBtn = 'btn h-9 min-h-0 px-3 text-sm font-normal text-white bg-[#1f5c45] border-[#1f5c45] rounded-lg shadow-none'

function UserProfilePage() {
    // ---------- personal details ----------
    const [profile, setProfile] = useState({ name: 'Rahul Sharma', email: 'rahul@example.com', mobile: '9876543210' })
    const [draftProfile, setDraftProfile] = useState(profile) // values typed while editing
    const [isEditingProfile, setIsEditingProfile] = useState(false)

    // ---------- addresses ----------
    const [addresses, setAddresses] = useState<Address[]>([
        { id: 1, label: 'Home', line1: 'Flat 12, Sai Residency, FC Road', line2: 'Shivajinagar, Pune – 411005' },
        { id: 2, label: 'College', line1: 'Room 204, Lotus Hostel, Law College Road', line2: 'Erandwane, Pune – 411004' },
    ])
    const [editingId, setEditingId] = useState<number | null>(null) // which address is being edited
    const [draftAddress, setDraftAddress] = useState({ label: '', line1: '', line2: '' })

    // ---------- personal details handlers ----------
    const handleEditProfileClick = () => {
        setDraftProfile(profile)
        setIsEditingProfile(true)
    }

    const handleSaveProfileClick = () => {
        if (draftProfile.name.trim() == '' || draftProfile.email.trim() == '' || draftProfile.mobile.trim() == '') {
            alert('Please fill all the details')
            return
        }
        setProfile(draftProfile)
        setIsEditingProfile(false)
    }

    const handleCancelProfileClick = () => {
        setIsEditingProfile(false)
    }

    // ---------- address handlers ----------
    const handleEditAddressClick = (address: Address) => {
        setEditingId(address.id)
        setDraftAddress({ label: address.label, line1: address.line1, line2: address.line2 })
    }

    const handleSaveAddressClick = (id: number) => {
        if (draftAddress.label.trim() == '' || draftAddress.line1.trim() == '' || draftAddress.line2.trim() == '') {
            alert('Please fill all the address fields')
            return
        }
        setAddresses(addresses.map(address => (address.id == id ? { ...address, ...draftAddress } : address)))
        setEditingId(null)
    }

    const handleCancelAddressClick = () => {
        setEditingId(null)
    }

    const handleDeleteAddressClick = (id: number) => {
        if (!window.confirm('Delete this address?')) return
        setAddresses(addresses.filter(address => address.id != id))
        if (editingId == id) setEditingId(null)
    }

    return (
        <div className="flex flex-col h-screen bg-[#f4f0e9] text-[#1f1f1c]">
            <Navbar />

            {/* main scrolls inside itself only if the screen is too small, so nothing is ever cut off */}
            <main className="flex-1 min-h-0 overflow-y-auto px-5 py-5 lg:px-10 lg:py-6">
                {/* heading */}
                <div className="mb-4">
                    <h1 className="text-3xl font-bold">My Profile</h1>
                    <p className="mt-1 text-sm text-[#6b6b65]">Your personal details and saved delivery addresses.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.45fr] gap-5 lg:gap-6 items-start">

                    {/* ===== LEFT CARD: personal information ===== */}
                    <section className="card bg-white border border-[#e6e2da] rounded-xl">
                        <div className="card-body p-5 gap-0 text-sm">
                            <h2 className="card-title text-xl font-semibold">Personal information</h2>
                            <p className="mt-1 mb-3 text-[#6b6b65]">
                                {isEditingProfile ? 'Update your details and click Save.' : 'Your details are shown in read-only mode.'}
                            </p>

                            {/* field: name */}
                            <div className="mb-3">
                                <label className="block mb-1.5">Name</label>
                                <input
                                    type="text"
                                    value={isEditingProfile ? draftProfile.name : profile.name}
                                    onChange={e => setDraftProfile({ ...draftProfile, name: e.target.value })}
                                    readOnly={!isEditingProfile}
                                    className={isEditingProfile ? inputEditingClass : inputClass}
                                />
                            </div>

                            {/* field: email */}
                            <div className="mb-3">
                                <label className="block mb-1.5">Email</label>
                                <input
                                    type="email"
                                    value={isEditingProfile ? draftProfile.email : profile.email}
                                    onChange={e => setDraftProfile({ ...draftProfile, email: e.target.value })}
                                    readOnly={!isEditingProfile}
                                    className={isEditingProfile ? inputEditingClass : inputClass}
                                />
                            </div>

                            {/* field: mobile */}
                            <div className="mb-3">
                                <label className="block mb-1.5">Mobile</label>
                                <input
                                    type="tel"
                                    value={isEditingProfile ? draftProfile.mobile : profile.mobile}
                                    onChange={e => setDraftProfile({ ...draftProfile, mobile: e.target.value })}
                                    readOnly={!isEditingProfile}
                                    className={isEditingProfile ? inputEditingClass : inputClass}
                                />
                            </div>

                            {/* button row 1: changes with edit mode */}
                            <div className="flex flex-wrap gap-2 my-3">
                                {isEditingProfile ? (
                                    <>
                                        <button onClick={handleSaveProfileClick} className={primaryBtn}>Save Changes</button>
                                        <button onClick={handleCancelProfileClick} className={outlineBtn}>Cancel</button>
                                    </>
                                ) : (
                                    <>
                                        <button onClick={handleEditProfileClick} className={primaryBtn}>Edit Profile</button>
                                        <button className={outlineBtn}>Change Password</button>
                                    </>
                                )}
                            </div>

                            {/* button row 2 */}
                            <div>
                                <button className={dangerBtn}>Logout</button>
                            </div>
                        </div>
                    </section>

                    {/*RIGHT CARD: saved addresses */}
                    <section className="card bg-white border border-[#e6e2da] rounded-xl">
                        <div className="card-body p-5 gap-0 text-sm">

                            {/* header row */}
                            <div className="flex justify-between items-center mb-4">
                                <h2 className="card-title text-xl font-semibold">Saved Addresses</h2>
                                <button className={outlineBtn}>Add Address</button>
                            </div>

                            {/* address list */}
                            {addresses.map(address => (
                                <div key={address.id} className="p-4 mb-3 last:mb-0 border border-[#e6e2da] rounded-lg">
                                    {editingId == address.id ? (
                                        /* ----- edit mode for this address ----- */
                                        <div>
                                            <input
                                                type="text"
                                                value={draftAddress.label}
                                                onChange={e => setDraftAddress({ ...draftAddress, label: e.target.value })}
                                                placeholder="Label (Home, College...)"
                                                className={inputEditingClass + ' mb-2'}
                                            />
                                            <input
                                                type="text"
                                                value={draftAddress.line1}
                                                onChange={e => setDraftAddress({ ...draftAddress, line1: e.target.value })}
                                                placeholder="Address line 1"
                                                className={inputEditingClass + ' mb-2'}
                                            />
                                            <input
                                                type="text"
                                                value={draftAddress.line2}
                                                onChange={e => setDraftAddress({ ...draftAddress, line2: e.target.value })}
                                                placeholder="Area, City – Pincode"
                                                className={inputEditingClass + ' mb-3'}
                                            />
                                            <div className="flex gap-2">
                                                <button onClick={() => handleSaveAddressClick(address.id)} className={smallPrimaryBtn}>Save</button>
                                                <button onClick={handleCancelAddressClick} className={smallOutlineBtn}>Cancel</button>
                                            </div>
                                        </div>
                                    ) : (
                                        /* ----- normal view ----- */
                                        <div className="flex flex-wrap justify-between items-center gap-3">
                                            <div>
                                                <h3 className="mb-1 text-base font-semibold">{address.label}</h3>
                                                <p className="mb-1 text-base">{address.line1}</p>
                                                <p className="text-base text-[#6b6b65]">{address.line2}</p>
                                            </div>
                                            <div className="flex gap-2">
                                                <button onClick={() => handleEditAddressClick(address)} className={smallOutlineBtn}>Edit</button>
                                                <button onClick={() => handleDeleteAddressClick(address.id)} className={smallDangerBtn}>Delete</button>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ))}

                            {/* shown when every address is deleted */}
                            {addresses.length == 0 && (
                                <p className="text-base text-[#6b6b65]">No saved addresses yet.</p>
                            )}
                        </div>
                    </section>
                </div>
            </main>
        </div>
    )
}

export default UserProfilePage