import { useState, useEffect } from 'react'
import { supabase } from './supabaseClient'
import './App.css'

function extractBookingDetails(value = '') {
  const customer = value.match(/Customer:\s*(.*?)\s*,\s*Phone:/i)
  const phone = value.match(/Phone:\s*(.*?)\s*,\s*Service:/i)
  const service = value.match(/Service:\s*(.*)$/i)

  return {
    customer: customer ? customer[1] : 'Not provided',
    phone: phone ? phone[1] : 'Not provided',
    service: service ? service[1] : value
  }
}

function App() {
  const [artisans, setArtisans] = useState([])
  const [search, setSearch] = useState('')
  const [location, setLocation] = useState('All Greater Accra')
  const [loading, setLoading] = useState(true)
  const [showRegistration, setShowRegistration] = useState(false)
  const [selectedArtisan, setSelectedArtisan] = useState(null)
  const [saving, setSaving] = useState(false)

  const [businessName, setBusinessName] = useState('')
  const [skill, setSkill] = useState('')
  const [experience, setExperience] = useState('')
  const [phone, setPhone] = useState('')
  const [description, setDescription] = useState('')
  const [artisanLocation, setArtisanLocation] = useState('')

  const [customerName, setCustomerName] = useState('')
  const [customerPhone, setCustomerPhone] = useState('')
  const [serviceDescription, setServiceDescription] = useState('')
  const [bookingLocation, setBookingLocation] = useState('')

  // Administrator states
  const [session, setSession] = useState(null)
  const [profileRole, setProfileRole] = useState('')
const [checkingAdmin, setCheckingAdmin] = useState(false)
  const [showAdminLogin, setShowAdminLogin] = useState(false)
  const [adminDashboardOpen, setAdminDashboardOpen] = useState(false)

  const [adminEmail, setAdminEmail] = useState('')
  const [adminPassword, setAdminPassword] = useState('')
  const [adminSaving, setAdminSaving] = useState(false)
  const [adminError, setAdminError] = useState('')
const [isPasswordRecovery, setIsPasswordRecovery] = useState(false)
const [newPassword, setNewPassword] = useState('')
const [confirmNewPassword, setConfirmNewPassword] = useState('')
  const [bookings, setBookings] = useState([])
  const [bookingsLoading, setBookingsLoading] = useState(false)
  const [updatingBookingId, setUpdatingBookingId] = useState(null)
const [contactRequests, setContactRequests] = useState([])
const [contactRequestsLoading, setContactRequestsLoading] = useState(false)

const services = [
  // Construction and Building
  'Mason',
  'Bricklayer',
  'Carpenter',
  'Roofer',
  'Tiler',
  'Plasterer',
  'Painter',
  'POP Installer',
  'Ceiling Installer',
  'Welder',
  'Steel Bender',
  'Glazier (Glass Installer)',
  'Aluminium Fabricator',
  'Paving Stone Installer',
  'Concrete Worker',

  // Electrical and Electronics
  'Electrician',
  'Solar Panel Installer',
  'CCTV Installer',
  'Electric Fence Installer',
  'Generator Technician',
  'Electrical Appliance Repairer',
  'Electronics Technician',
  'Satellite Dish Installer',
  'Security Alarm Technician',

  // Plumbing and Water
  'Plumber',
  'Borehole Driller',
  'Water Pump Technician',
  'Water Tank Installer',
  'Drainage Technician',
  'Pipe Fitter',
  'Water Heater Technician',

  // Air Conditioning and Refrigeration
  'AC Technician',
  'Refrigerator Repairer',
  'Freezer Technician',
  'Cold Room Technician',
  'Ventilation Technician',

  // Automotive
  'Auto Mechanic',
  'Auto Electrician',
  'Car Sprayer',
  'Panel Beater',
  'Tyre Technician',
  'Car Wash Operator',
  'Vehicle Diagnostic Technician',
  'Vulcanizer',
  'Motorcycle Mechanic',

  // Furniture and Interior
  'Furniture Maker',
  'Upholsterer',
  'Furniture Repairer',
  'Interior Decorator',
  'Kitchen Cabinet Installer',
  'Wardrobe Installer',
  'Curtain and Blinds Installer',

  // Beauty and Personal Care
  'Hairdresser',
  'Barber',
  'Makeup Artist',
  'Nail Technician',
  'Massage Therapist',
  'Tattoo Artist',

  // Fashion and Textile
  'Tailor',
  'Fashion Designer',
  'Seamstress',
  'Shoe Maker',
  'Shoe Repairer',
  'Leather Worker',
  'Embroidery Specialist',

  // Cleaning and Maintenance
  'Professional Cleaner',
  'Fumigation Specialist',
  'Pest Control Technician',
  'Gardener',
  'Landscaper',
  'Swimming Pool Technician',
  'Housekeeper',

  // Technology
  'Computer Technician',
  'Phone Repair Technician',
  'CCTV Technician',
  'Network Technician',
  'Printer Repair Technician',
  'Graphic Designer',
  'Photographer',
  'Signage Maker',

  // Additional
  'Other'
]
  const areas = [
    'Tema', 'Ashaiman', 'Afienya', 'Dawhenya',
    'Prampram', 'Spintex', 'Madina', 'Adenta',
    'East Legon', 'Accra Central', 'Dansoman',
    'Kasoa', 'Other'
  ]

  // Fetch artisans
  const fetchArtisans = async () => {
    setLoading(true)

    const { data, error } = await supabase
      .from('artisans')
      .select('*')

    if (error) {
      console.log(error.message)
    } else {
      setArtisans(data || [])
    }

    setLoading(false)
  }
const updateArtisanStatus = async (artisanId, newStatus) => {
  const { error } = await supabase
    .from('artisans')
    .update({ status: newStatus })
    .eq('id', artisanId)

  if (error) {
    alert('Could not update artisan: ' + error.message)
  } else {
    alert(`Artisan ${newStatus} successfully!`)
    fetchArtisans()
  }
}
  // Fetch customer bookings
  const fetchBookings = async () => {
    setBookingsLoading(true)
    setAdminError('')

    const { data, error } = await supabase
      .from('bookings')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      setAdminError('Could not load bookings: ' + error.message)
    } else {
      setBookings(data || [])
    }

    setBookingsLoading(false)
  }
const fetchContactRequests = async () => {
  setContactRequestsLoading(true)

  const { data, error } = await supabase
    .from('contact_requests')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) {
    setAdminError('Could not load contact requests: ' + error.message)
  } else {
    setContactRequests(data || [])
  }

  setContactRequestsLoading(false)
};

const sendArtisanContact = (request) => {
  const customerPhone = request.customer_phone
    .replace(/\D/g, '')
    .replace(/^0/, '233')
const markContactShared = async (request) => {
  const { error } = await supabase
    .from('contact_requests')
    .update({
      status: 'shared',
      reviewed_at: new Date().toISOString()
    })
    .eq('id', request.id)

  if (error) {
    alert('Could not update status: ' + error.message)
  } else {
    setContactRequests((current) =>
      current.map((item) =>
        item.id === request.id
          ? { ...item, status: 'shared' }
          : item
      )
    )

    alert('Contact request marked as shared!')
  }
}
  const message = `Hello ${request.customer_name},

Thank you for using ED-SHINE!

Here are the artisan details you requested:

Artisan: ${request.artisan_name}
Service: ${request.service_description}
Contact Number: ${request.artisan_phone}

Thank you for choosing ED-SHINE!`

  const whatsappLink = `https://wa.me/${customerPhone}?text=${encodeURIComponent(message)}`

  window.open(whatsappLink, '_blank')
}
  // Check existing login session
 // Check existing login session
useEffect(() => {
  let active = true

  const recoveryUrl =
    window.location.hash.includes('type=recovery') ||
    new URLSearchParams(window.location.search).get('type') === 'recovery'

  if (recoveryUrl) {
    setIsPasswordRecovery(true)
    setShowAdminLogin(false)
    setAdminDashboardOpen(false)
  }

  supabase.auth.getSession().then(({ data, error }) => {
    if (!active) return

    if (error) {
      console.log(error.message)
    }

    setSession(data.session)
  })

  const {
    data: { subscription }
  } = supabase.auth.onAuthStateChange((event, nextSession) => {
    setSession(nextSession)

    if (event === 'PASSWORD_RECOVERY' || recoveryUrl) {
      setIsPasswordRecovery(true)
      setShowAdminLogin(false)
      setAdminDashboardOpen(false)
    }
  })

  return () => {
    active = false
    subscription.unsubscribe()
  }
}, [])
  // Verify administrator role
  useEffect(() => {
    let active = true

    const verifyAdmin = async () => {
      if (!session?.user?.id) {
        setProfileRole('')
        setBookings([])
        setCheckingAdmin(false)
        return
      }

      setCheckingAdmin(true)

      const { data, error } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', session.user.id)
        .maybeSingle()

      if (!active) return

      if (error) {
        setAdminError('Administrator verification failed: ' + error.message)
        setProfileRole('')
      } else {
        const role = data?.role || ''
        setProfileRole(role)

          if (role === 'admin') {
          setAdminDashboardOpen(true)
          setShowAdminLogin(false)
        } else {
          setAdminDashboardOpen(false)
        }
      }

      setCheckingAdmin(false)
    }

    verifyAdmin()

    return () => {
      active = false
    }
  }, [session])

  // Load artisans when website opens
  useEffect(() => {
    fetchArtisans()
  }, [])

  // Load bookings when administrator opens dashboard
  useEffect(() => {
    if (profileRole === 'admin' && adminDashboardOpen) {
      fetchBookings()
    }
  }, [profileRole, adminDashboardOpen])

  // Administrator login
  const handleAdminLogin = async (e) => {
    e.preventDefault()

    setAdminSaving(true)
    setAdminError('')

    const { data, error } = await supabase.auth.signInWithPassword({
      email: adminEmail.trim(),
      password: adminPassword
    })

    setAdminSaving(false)

    if (error) {
      setAdminError(error.message)
    } else {
      setSession(data.session)
      setAdminPassword('')
      setShowAdminLogin(false)
      setAdminDashboardOpen(true)
    }
  }
// Update administrator password
const handlePasswordUpdate = async (e) => {
  e.preventDefault()

  if (newPassword.length < 6) {
    alert('Password must contain at least 6 characters.')
    return
  }

  if (newPassword !== confirmNewPassword) {
    alert('Passwords do not match.')
    return
  }

  setAdminSaving(true)

  const { error } = await supabase.auth.updateUser({
    password: newPassword
  })

  setAdminSaving(false)

  if (error) {
    alert(error.message)
  } else {
    alert('Password changed successfully!')
    setIsPasswordRecovery(false)
    setNewPassword('')
    setConfirmNewPassword('')
  }
}
  // Administrator logout// Send password reset email
const handleForgotPassword = async () => {
  if (!adminEmail.trim()) {
    setAdminError('Enter your administrator email address first.')
    return
  }

  setAdminSaving(true)
  setAdminError('')

  const { error } = await supabase.auth.resetPasswordForEmail(
    adminEmail.trim(),
    {
      redirectTo: 'http://localhost:5173'
    }
  )

  setAdminSaving(false)

  if (error) {
    setAdminError(error.message)
  } else {
    alert('Password reset link sent! Check your email inbox.')
  }
}
  const handleAdminLogout = async () => {
    const { error } = await supabase.auth.signOut()

    if (error) {
      alert(error.message)
    } else {
      setSession(null)
      setProfileRole('')
      setAdminDashboardOpen(false)
      setShowAdminLogin(false)
      alert('Administrator signed out successfully.')
    }
  }

  // Update booking status
  const updateBookingStatus = async (bookingId, newStatus) => {
    setUpdatingBookingId(bookingId)

    const { data, error } = await supabase
      .from('bookings')
      .update({ status: newStatus })
      .eq('id', bookingId)
      .select()
      .single()

    setUpdatingBookingId(null)

    if (error) {
      alert('Could not update booking: ' + error.message)
    } else {
      setBookings((previous) =>
        previous.map((booking) =>
          booking.id === bookingId ? data : booking
        )
      )
      alert('Booking status updated successfully!')
    }
  }

  // Artisan registration
  const handleRegistration = async (e) => {
    e.preventDefault()
    setSaving(true)

    const { error } = await supabase.from('artisans').insert([{
      business_name: businessName,
      skill,
      location: artisanLocation,
      experience,
      phone,
    description,
status: 'pending'
    }])

    setSaving(false)

    if (error) {
      alert(error.message)
    } else {
      alert('Registration submitted successfully!')

      setBusinessName('')
      setSkill('')
      setExperience('')
      setPhone('')
      setDescription('')
      setArtisanLocation('')
      setShowRegistration(false)

      fetchArtisans()
    }
  }

  // Customer booking
  const handleBooking = async (e) => {
    e.preventDefault()
    setSaving(true)

    const { error } = await supabase.from('bookings').insert([{
      artisan_id: selectedArtisan.id,
      service_description: `Customer: ${customerName}, Phone: ${customerPhone}, Service: ${serviceDescription}`,
      location: bookingLocation,
      status: 'pending'
    }])

    setSaving(false)

    if (error) {
      alert('Booking failed: ' + error.message)
    } else {
      alert('Booking submitted successfully! The artisan can now be contacted.')

      setCustomerName('')
      setCustomerPhone('')
      setServiceDescription('')
      setBookingLocation('')
      setSelectedArtisan(null)
    }
  }

  // Search and location filtering
  const filteredArtisans = artisans.filter((artisan) => {
    const searchText = search.toLowerCase()

    const matchesSearch =
      (artisan.business_name || '').toLowerCase().includes(searchText) ||
      (artisan.skill || '').toLowerCase().includes(searchText)

    const matchesLocation =
      location === 'All Greater Accra' ||
      (artisan.location || '').toLowerCase().includes(location.toLowerCase())

return (
  artisan.status === 'approved' &&
  matchesSearch &&
  matchesLocation
)
  })
const requestArtisanContact = async (artisan) => {
  const customerName = window.prompt('Enter your name:')
  if (!customerName) return

  const customerPhone = window.prompt('Enter your phone number:')
  if (!customerPhone) return

  const { error } = await supabase
    .from('contact_requests')
    .insert([{
      artisan_id: String(artisan.id),
      artisan_name: artisan.business_name,
      artisan_phone: artisan.phone,
      customer_name: customerName,
      customer_phone: customerPhone,
      service_description: artisan.skill
    }])

  if (error) {
    alert('Request failed: ' + error.message)
  } else {
    alert('Your contact request has been sent to ED-SHINE successfully!')
  }
}
  return (
    <div className="app">
<header>
      <p>Admin status: {checkingAdmin ? 'Checking...' : profileRole || 'Not detected'}</p>
<img
  src="/ed-shine-logo.png"
  alt="ED-SHINE Logo"
  className="app-logo"
/>
        <p>Find trusted artisans around Greater Accra.</p>

        <button onClick={() => setShowRegistration(true)}>
          Register as an Artisan
        </button>

        <button
          type="button"
          onClick={() => {
            if (profileRole === 'admin') {
              setAdminDashboardOpen(!adminDashboardOpen)
            } else {
              setShowAdminLogin(!showAdminLogin)
            }
          }}
        >
          {checkingAdmin
            ? 'Checking Account...'
            : profileRole === 'admin'
              ? (adminDashboardOpen ? 'Hide Admin Dashboard' : 'Admin Dashboard')
              : 'Admin Login'}
        </button>
      </header>

      <main>
{/* Password recovery form */}
{isPasswordRecovery && (
  <section>
    <h2>Reset Administrator Password</h2>

    <form onSubmit={handlePasswordUpdate}>
      <input
        type="password"
        placeholder="Enter New Password"
        value={newPassword}
        onChange={(e) => setNewPassword(e.target.value)}
        minLength={6}
        required
      />

      <input
        type="password"
        placeholder="Confirm New Password"
        value={confirmNewPassword}
        onChange={(e) => setConfirmNewPassword(e.target.value)}
        minLength={6}
        required
      />

      <button type="submit" disabled={adminSaving}>
        {adminSaving ? 'Updating...' : 'Change Password'}
      </button>
    </form>
  </section>
)}
        {/* Administrator login */}
        {showAdminLogin && profileRole !== 'admin' && (
          <section>
            <h2>ED-SHINE Administrator Login</h2>

            {adminError && <p>{adminError}</p>}

            <form onSubmit={handleAdminLogin}>
              <input
                type="email"
                placeholder="Administrator Email"
                value={adminEmail}
                onChange={(e) => setAdminEmail(e.target.value)}
                required
              />

              <input
                type="password"
                placeholder="Password"
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
                required
              />

              <button type="submit" disabled={adminSaving}>
                {adminSaving ? 'Signing in...' : 'Login'}
              </button>
<button
  type="button"
  onClick={handleForgotPassword}
  disabled={adminSaving}
>
  Forgot Password?
</button>
              <button
                type="button"
                onClick={() => setShowAdminLogin(false)}
              >
                Close
              </button>
            </form>
          </section>
        )}

        {/* Administrator dashboard */}
        {profileRole === 'admin' && adminDashboardOpen && (
          <section className="admin-dashboard">

            <h2>ED-SHINE Admin Dashboard</h2>

            <p>Administrator: {session?.user?.email}</p>

            <button type="button" onClick={fetchBookings}>
              Refresh Bookings
            </button>
<button type="button" onClick={fetchContactRequests}>
  Refresh Contact Requests
</button>
            <button type="button" onClick={handleAdminLogout}>
              Sign Out
            </button>

            <hr />

            <h3>Dashboard Overview</h3>

            <p><strong>Total Registered Artisans:</strong> {artisans.length}</p>

            <p><strong>Total Customer Bookings:</strong> {bookings.length}</p>
<p>
  <strong>Approved Artisans:</strong>{' '}
  {artisans.filter((a) => a.status === 'approved').length}
</p>

<p>
  <strong>Pending Artisan Approvals:</strong>{' '}
  {artisans.filter((a) => a.status === 'pending').length}
</p>

<p>
  <strong>Declined Artisans:</strong>{' '}
  {artisans.filter((a) => a.status === 'declined').length}
</p>
            <p>
              <strong>Pending Bookings:</strong>{' '}
              {bookings.filter((b) => b.status === 'pending').length}
            </p>

            <p>
              <strong>Approved Bookings:</strong>{' '}
              {bookings.filter((b) => b.status === 'approved').length}
            </p>

            <hr />
<hr />

<h3>Customer Contact Requests</h3>

{contactRequestsLoading ? (
  <p>Loading contact requests...</p>
) : contactRequests.length === 0 ? (
  <p>No contact requests found. Click Refresh Contact Requests.</p>
) : (
  contactRequests.map((request) => (
    <div className="artisan-card" key={request.id}>
      <h4>Customer: {request.customer_name}</h4>
      <p><strong>Customer Phone:</strong> {request.customer_phone}</p>
      <p><strong>Artisan:</strong> {request.artisan_name}</p>
      <p><strong>Artisan Phone:</strong> {request.artisan_phone}</p>
      <p><strong>Service:</strong> {request.service_description}</p>
      <p><strong>Status:</strong> {request.status}</p><button
  type="button"
  onClick={() => sendArtisanContact(request)}
>
  Send Artisan Contact on WhatsApp<button
  type="button"
  onClick={() => markContactShared(request)}
  disabled={request.status === 'shared'}
>
  {request.status === 'shared' ? 'Contact Shared ✓' : 'Mark as Contact Shared'}
</button>

</button>

      <p><strong>Date:</strong> {new Date(request.created_at).toLocaleString()}</p>
    </div>
  ))
)}
            <h3>Customer Bookings</h3>

            {adminError && <p>{adminError}</p>}

            {bookingsLoading ? (
              <p>Loading bookings...</p>
            ) : bookings.length === 0 ? (
              <p>No customer bookings found.</p>
            ) : (
              bookings.map((booking) => {
                const details = extractBookingDetails(
                  booking.service_description
                )

                const artisan = artisans.find(
                  (a) => a.id === booking.artisan_id
                )

                return (
                  <div className="artisan-card" key={booking.id}>
                    <h4>Customer: {details.customer}</h4>

                    <p><strong>Phone:</strong> {details.phone}</p>

                    <p><strong>Service Requested:</strong> {details.service}</p>

                    <p><strong>Customer Location:</strong> {booking.location}</p>

                    <p>
                      <strong>Artisan:</strong>{' '}
                      {artisan?.business_name || 'Artisan information unavailable'}
                    </p>

                    <p>
                      <strong>Current Status:</strong> {booking.status}
                    </p>

                    <p>
                      <strong>Date:</strong>{' '}
                      {booking.created_at
                        ? new Date(booking.created_at).toLocaleString()
                        : 'Not available'}
                    </p>

                    <label>Update Booking Status:</label>

                    <select
                      value={booking.status || 'pending'}
                      disabled={updatingBookingId === booking.id}
                      onChange={(e) =>
                        updateBookingStatus(booking.id, e.target.value)
                      }
                    >
                      <option value="pending">Pending</option>
                      <option value="approved">Approved</option>
                      <option value="rejected">Rejected</option>
                      <option value="completed">Completed</option>
                    </select>
                  </div>
                )
              })
            )}

            <hr />

            <h3>Registered Artisans</h3>

            {artisans.length === 0 ? (
              <p>No artisans registered yet.</p>
            ) : (
              artisans.map((artisan) => (
                <div className="artisan-card" key={artisan.id}>
                  <h4>{artisan.business_name}</h4>

                  <p><strong>Service:</strong> {artisan.skill}</p>

                  <p><strong>Location:</strong> {artisan.location}</p>

                  <p><strong>Phone:</strong> {artisan.phone}</p>

                  <p><strong>Experience:</strong> {artisan.experience}</p><p><strong>Approval Status:</strong> {artisan.status}</p>

{artisan.status === 'pending' && (
  <>
    <button
      type="button"
      onClick={() => updateArtisanStatus(artisan.id, 'approved')}
    >
      Approve Artisan
    </button>

    <button
      type="button"
      onClick={() => updateArtisanStatus(artisan.id, 'declined')}
    >
      Decline Artisan
    </button>
  </>
)}

                </div>
              ))
            )}

          </section>
        )}

        {/* Artisan registration */}
        {showRegistration && (
          <section>
            <h2>Artisan Registration</h2>

            <form onSubmit={handleRegistration}>
              <input
                placeholder="Business Name"
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                required
              />

              <select
                value={skill}
                onChange={(e) => setSkill(e.target.value)}
                required
              >
                <option value="">Select Your Service</option>
                {services.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>

              <select
                value={artisanLocation}
                onChange={(e) => setArtisanLocation(e.target.value)}
                required
              >
                <option value="">Select Your Location</option>
                {areas.map((a) => (
                  <option key={a}>{a}</option>
                ))}
              </select>

              <input
                placeholder="Years of Experience"
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
              />

              <input
                placeholder="Phone Number"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />

              <textarea
                placeholder="Describe your services"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />

              <button type="submit" disabled={saving}>
                {saving ? 'Submitting...' : 'Submit Registration'}
              </button>

              <button
                type="button"
                onClick={() => setShowRegistration(false)}
              >
                Close
              </button>
            </form>
          </section>
        )}

        {/* Customer booking form */}
        {selectedArtisan && (
          <section>
            <h2>Book {selectedArtisan.business_name}</h2>

            <form onSubmit={handleBooking}>
              <input
                placeholder="Your Full Name"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                required
              />

              <input
                placeholder="Your Phone Number"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                required
              />

              <textarea
                placeholder="Describe the service you need"
                value={serviceDescription}
                onChange={(e) => setServiceDescription(e.target.value)}
                required
              />

              <input
                placeholder="Your Location"
                value={bookingLocation}
                onChange={(e) => setBookingLocation(e.target.value)}
                required
              />

              <button type="submit" disabled={saving}>
                {saving ? 'Submitting...' : 'Submit Booking'}
              </button>

              <button
                type="button"
                onClick={() => setSelectedArtisan(null)}
              >
                Cancel
              </button>
            </form>
          </section>
        )}

        {/* Artisan search */}
        <section>
          <h2>Find an Artisan</h2>

          <input
            placeholder="Search by name or service..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          >
            <option>All Greater Accra</option>
            {areas.map((a) => (
              <option key={a}>{a}</option>
            ))}
          </select>

          <h3>Available Artisans</h3>

          {loading ? (
            <p>Loading artisans...</p>
          ) : filteredArtisans.length === 0 ? (
            <p>No artisans found. Try another search.</p>
          ) : (
            <div className="artisan-list">
              {filteredArtisans.map((artisan) => (
                <div className="artisan-card" key={artisan.id}>
                  <h3>{artisan.business_name}</h3>

                  <p><strong>Service:</strong> {artisan.skill}</p>

                  <p><strong>Location:</strong> {artisan.location}</p>

                  <p><strong>Experience:</strong> {artisan.experience}</p>

                  <p>{artisan.description}</p>

                  <button onClick={() => setSelectedArtisan(artisan)}>
                    Book This Artisan
                  </button>

                  <br />
<button onClick={() => requestArtisanContact(artisan)}>
  Request Artisan Contact
</button>

                    <button>Contact Artisan</button>
                  
                </div>
              ))}
            </div>
          )}
        </section>

      </main>

      <footer>
        <p>© 2026 ED-SHINE. Connecting customers with trusted artisans.</p>
      </footer>

    </div>
  )
}

export default App