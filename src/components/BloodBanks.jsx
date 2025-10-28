import { useEffect, useState } from "react"
import axios from "axios"
import questionIcon from '../assets/question-icon.svg'
import deleteIcon from '../assets/delete-icon.svg'
function BloodBanks(){

    const [bloodBankList,setBloodBankList]=useState(null)
    const [selectedState, setSelectedState] = useState("")
    const [selectedCity, setSelectedCity] = useState("")

    useEffect(()=>{
        (async()=>{
            try{
                const token = localStorage.getItem('token')
                const response = await axios.get('https://blood-bank.veldev.com/Laravel-Blood-Bank/public/api/bloodBanks',{
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                })
                const payload = response?.data?.data || response?.data?.response || response?.data
                setBloodBankList(payload)
            }catch(error){
                console.error('Error fetching blood banks:', error)
            }
        })()
    },[])
    
    const uniqueStates = Array.isArray(bloodBankList)
        ? Array.from(new Set(bloodBankList.map(b => b?.state).filter(Boolean))).sort()
        : []
    const uniqueCities = Array.isArray(bloodBankList)
        ? Array.from(new Set(
            (selectedState
                ? bloodBankList.filter(b => b?.state === selectedState)
                : bloodBankList
            ).map(b => b?.city).filter(Boolean)
          )).sort()
        : []

    const filteredBanks = Array.isArray(bloodBankList)
        ? bloodBankList.filter(b => {
            const stateOk = selectedState ? b?.state === selectedState : true
            const cityOk = selectedCity ? b?.city === selectedCity : true
            return stateOk && cityOk
        })
        : []

    return <>
        <div className="heading-area">
            <h1 className="page-title">Blood Banks</h1>
            <div className="action-area">
                <div className="item">
                    <label htmlFor="state">State</label>
                    <select name="state" id="state" className="form-select form-select-sm" value={selectedState} onChange={(e)=>{ setSelectedState(e.target.value); setSelectedCity("") }}>
                        <option value="">None Selected</option>
                        {uniqueStates.map(st => <option key={st} value={st}>{st}</option>)}
                    </select>
                </div>
                <div className="item">
                    <label htmlFor="city">City</label>
                    <select name="city" id="city" className="form-select form-select-sm" value={selectedCity} onChange={(e)=> setSelectedCity(e.target.value)}>
                        <option value="">None Selected</option>
                        {uniqueCities.map(ct => <option key={ct} value={ct}>{ct}</option>)}
                    </select>
                </div>
            </div>
        </div>

        <div className="table-responsive">
            <table className="table">
                <thead>
                    <tr>
                        <td>Blood Bank</td>
                        <td>Contact Number</td>
                        <td>City</td>
                        <td>State</td>
                        <td>Address</td>
                        <td>Action</td>
                    </tr>
                </thead>
                <tbody>
                    {Array.isArray(bloodBankList) && filteredBanks.length > 0 ? (
                        filteredBanks.map((bank) => (
                            <tr key={bank?.id || bank?.blood_bank_id || `${bank?.name || bank?.blood_bank_name}-${bank?.contact_number || bank?.phone || ''}`}>
                                <td>{bank?.blood_bank_name || bank?.name || bank?.bankName || '-'}</td>
                                <td>{bank?.contact_number || bank?.phone || bank?.mobile || '-'}</td>
                                <td>{bank?.city || '-'}</td>
                                <td>{bank?.state || '-'}</td>
                                <td>{bank?.address || '-'}</td>
                                <td>
                                    <a href="#" className="img-icon">
                                        <img src={deleteIcon} alt="User"/>
                                    </a>
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="6">No blood banks found</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>

        <nav aria-label="Page navigation" className="pagination-nav">
            {/* <ul className="pagination">
                <li className="page-item"><a className="page-link" href="#" aria-label="Previous"><span aria-hidden="true">&laquo;</span></a></li>
                <li className="page-item"><a className="page-link active" href="#">1</a></li>
                <li className="page-item"><a className="page-link" href="#">2</a></li>
                <li className="page-item"><a className="page-link" href="#" aria-label="Next"><span aria-hidden="true">&raquo;</span></a></li>
            </ul> */}
        </nav>
    </>
}

export default BloodBanks