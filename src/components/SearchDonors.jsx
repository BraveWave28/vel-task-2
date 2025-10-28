import { useEffect, useMemo, useState } from 'react'
import axios from 'axios'

function SearchDonors(){
    const [donors, setDonors] = useState([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState("")

    const [stateFilter, setStateFilter] = useState("")
    const [districtFilter, setDistrictFilter] = useState("")
    const [cityFilter, setCityFilter] = useState("")
    const [bloodGroup, setBloodGroup] = useState("")

    const [masterStates, setMasterStates] = useState([])
    const [masterDistricts, setMasterDistricts] = useState([])
    const [masterCities, setMasterCities] = useState([])

    const fetchDonors = async (filters = {}) => {
        setLoading(true)
        setError("")
        try{
            const token = localStorage.getItem('token')
            const params = new URLSearchParams()
            params.set('limit','10')
            params.set('page','1')
            if(filters.state) params.set('state', filters.state)
            if(filters.city) params.set('city', filters.city)
            if(filters.district) params.set('district', filters.district)
            if(filters.blood_group) params.set('blood_group', filters.blood_group)

            const url = `https://blood-bank.veldev.com/Laravel-Blood-Bank/public/api/searchDonars?${params.toString()}`
            const res = await axios.get(url,{
                headers: token ? { 'Authorization': `Bearer ${token}` } : {}
            })
            const payload = res?.data?.data || res?.data?.response || res?.data
            const list = Array.isArray(payload?.data) ? payload.data : Array.isArray(payload) ? payload : []
            setDonors(list)
        }catch(e){
            setError('Failed to fetch donors')
            console.log('Donor search error', e)
        }finally{
            setLoading(false)
        }
    }

    // Build master option lists once (independent of current donor list)
    useEffect(()=>{
        (async()=>{
            try{
                const token = localStorage.getItem('token')
                const params = new URLSearchParams()
                params.set('limit','500')
                params.set('page','1')
                const url = `https://blood-bank.veldev.com/Laravel-Blood-Bank/public/api/searchDonars?${params.toString()}`
                const res = await axios.get(url,{
                    headers: token ? { 'Authorization': `Bearer ${token}` } : {}
                })
                const payload = res?.data?.data || res?.data?.response || res?.data
                const list = Array.isArray(payload?.data) ? payload.data : Array.isArray(payload) ? payload : []
                const states = Array.from(new Set(list.map(d=> d?.state).filter(Boolean))).sort()
                const districts = Array.from(new Set(list.map(d=> d?.district).filter(Boolean))).sort()
                const cities = Array.from(new Set(list.map(d=> d?.city).filter(Boolean))).sort()
                setMasterStates(states)
                setMasterDistricts(districts)
                setMasterCities(cities)
            }catch(e){
                // Silent; options remain empty
                console.log('Failed loading master options', e)
            }
        })()
        // Load initial donors as well
        fetchDonors({})
    }, [])

    const onSubmit = (e) => {
        e.preventDefault()
        fetchDonors({
            state: stateFilter || undefined,
            district: districtFilter || undefined,
            city: cityFilter || undefined,
            blood_group: bloodGroup || undefined,
        })
    }

    return <>
        <div className="heading-area">
            <h1 className="page-title">Search Donors</h1>
            <div className="action-area"></div>
        </div>

        <div className="px-0 w-100">
            <div className="card w-100">
                <div className="card-body">
                    <form onSubmit={onSubmit}>
                        <div className="form-container w-100">
                            <div className="row">
                                <div className="col-lg-6">
                                    <div className="form-group">
                                        <label htmlFor="state">State</label>
                                        <select name="state" id="state" className="form-select" value={stateFilter} onChange={(e)=>{ setStateFilter(e.target.value) }}>
                                            <option value="">-- State --</option>
                                            {masterStates.map(st => <option key={st} value={st}>{st}</option>)}
                                        </select>
                                    </div>
                                </div>
                                <div className="col-lg-6">
                                    <div className="form-group">
                                        <label htmlFor="city">City</label>
                                        <select name="city" id="city" className="form-select" value={cityFilter} onChange={(e)=> setCityFilter(e.target.value)}>
                                            <option value="">-- City --</option>
                                            {masterCities.map(ct => <option key={ct} value={ct}>{ct}</option>)}
                                        </select>
                                    </div>
                                </div>

                                <div className="col-lg-6">
                                    <div className="form-group">
                                        <label htmlFor="district">District</label>
                                        <select name="district" id="district" className="form-select" value={districtFilter} onChange={(e)=>{ setDistrictFilter(e.target.value) }}>
                                            <option value="">-- District --</option>
                                            {masterDistricts.map(ds => <option key={ds} value={ds}>{ds}</option>)}
                                        </select>
                                    </div>
                                </div>

                                <div className="col-lg-6">
                                    <div className="form-group">
                                        <label htmlFor="blood_group">Blood Group</label>
                                        <select name="blood_group" id="blood_group" className="form-select" value={bloodGroup} onChange={(e)=> setBloodGroup(e.target.value)}>
                                            <option value="">-- Blood Group --</option>
                                            <option value="A+">A+</option>
                                            <option value="A-">A-</option>
                                            <option value="B+">B+</option>
                                            <option value="B-">B-</option>
                                            <option value="O+">O+</option>
                                            <option value="O-">O-</option>
                                            <option value="AB+">AB+</option>
                                            <option value="AB-">AB-</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="col-12">
                                    <button className="btn btn-red px-5 my-4" disabled={loading}>{loading ? 'Searching...' : 'Search'}</button>
                                    {error ? <span className="text-danger ms-3">{error}</span> : null}
                                </div>
                            </div>
                        </div>
                    </form>

                    <div className="table-responsive">
                        <table className="table">
                            <thead>
                                <tr>
                                    <td>Name</td>
                                    <td>Blood Group</td>
                                    <td>City</td>
                                    <td>District</td>
                                    <td>State</td>
                                    <td>Phone</td>
                                </tr>
                            </thead>
                            <tbody>
                                {Array.isArray(donors) && donors.length > 0 ? (
                                    donors.map((d, idx) => (
                                        <tr key={d?.id || d?.donor_id || `${d?.name || d?.donorName || 'donor'}-${idx}`}>
                                            <td>{d?.fullName || d?.donorName || '-'}</td>
                                            <td>{d?.blood_group || d?.bloodGroup || '-'}</td>
                                            <td>{d?.city || '-'}</td>
                                            <td>{d?.district || '-'}</td>
                                            <td>{d?.state || '-'}</td>
                                            <td>{d?.phone || d?.mobile || d?.contact_number || '-'}</td>
                                        </tr>
                                    ))
                                ) : (
                                    <tr>
                                        <td colSpan="6">{loading ? 'Loading...' : 'No donors found'}</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    </>
}
export default SearchDonors;