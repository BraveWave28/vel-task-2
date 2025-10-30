import { useEffect, useState } from "react"
import axios from "axios"
import deleteIcon from '../assets/delete-icon.svg'
import toast from 'react-hot-toast'
// import { API_BASE_URL } from '/config.js';

function BloodBanks() {
  const [bloodBankList, setBloodBankList] = useState([])
  const [selectedState, setSelectedState] = useState("")
  const [selectedCity, setSelectedCity] = useState("")
  const [pagination, setPagination] = useState({
    currentPage: 1,
    totalPages: 1,
  })

  const fetchBloodBanks = async (page = 1) => {
    try {
      const token = localStorage.getItem('token')
    //   const baseUrl=import.meta.env.VITE_REACT_VEL_API_BASE_URL;
    //   console.log(baseUrl);
    //   import.meta.env.VITE_API_BASE_URL
      const response = await axios.get(
        `${import.meta.env.VITE_REACT_VEL_API_BASE_URL}/bloodBanks?page=${page}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )

      const payload = response?.data?.response || []
      const paginationData = response?.data?.pagination || {}
      setBloodBankList(payload)
      setPagination({
        currentPage: paginationData.currentPage || 1,
        totalPages: paginationData.totalPages || 1,
      })
    } catch (error) {
      console.error('Error fetching blood banks:', error)
    }
  }

  useEffect(() => {
    fetchBloodBanks()
  }, [])

  const handleDelete = async (bloodBankId) => {
    if (!bloodBankId) return
    try {
      const token = localStorage.getItem('token')
      const url = `${import.meta.env.VITE_REACT_VEL_API_BASE_URL}/deleteBloodBank/${bloodBankId}`
      await axios.delete(url, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      await fetchBloodBanks(pagination.currentPage)
    } catch (error) {
      console.error('Error deleting blood bank:', error)
    }
  }

  const uniqueStates = Array.isArray(bloodBankList)
    ? Array.from(new Set(bloodBankList.map((b) => b?.state).filter(Boolean))).sort()
    : []

  const uniqueCities = Array.isArray(bloodBankList)
    ? Array.from(
        new Set(
          (selectedState
            ? bloodBankList.filter((b) => b?.state === selectedState)
            : bloodBankList
          )
            .map((b) => b?.city)
            .filter(Boolean)
        )
      ).sort()
    : []

  const filteredBanks = Array.isArray(bloodBankList)
    ? bloodBankList.filter((b) => {
        const stateOk = selectedState ? b?.state === selectedState : true
        const cityOk = selectedCity ? b?.city === selectedCity : true
        return stateOk && cityOk
      })
    : []

  const handlePageChange = (page) => {
    if (page < 1 || page > pagination.totalPages) return
    fetchBloodBanks(page)
  }

  return (
    <>
      <div className="heading-area">
        <h1 className="page-title">Blood Banks</h1>
        <div className="action-area">
          <div className="item">
            <label htmlFor="state">State</label>
            <select
              name="state"
              id="state"
              className="form-select form-select-sm"
              value={selectedState}
              onChange={(e) => {
                setSelectedState(e.target.value)
                setSelectedCity("")
              }}
            >
              <option value="">None Selected</option>
              {uniqueStates.map((st) => (
                <option key={st} value={st}>
                  {st}
                </option>
              ))}
            </select>
          </div>
          <div className="item">
            <label htmlFor="city">City</label>
            <select
              name="city"
              id="city"
              className="form-select form-select-sm"
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
            >
              <option value="">None Selected</option>
              {uniqueCities.map((ct) => (
                <option key={ct} value={ct}>
                  {ct}
                </option>
              ))}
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
            {filteredBanks.length > 0 ? (
              filteredBanks.map((bank) => (
                <tr key={bank?.bloodBankId}>
                  <td>{bank?.bankName || '-'}</td>
                  <td>{bank?.phone || '-'}</td>
                  <td>{bank?.city || '-'}</td>
                  <td>{bank?.state || '-'}</td>
                  <td>{bank?.address || '-'}</td>
                  <td>
                    <button
                      type="button"
                      className="img-icon"
                      style={{ backgroundColor: '#fff' }}
                      onClick={() =>
                        handleDelete(bank?.id || bank?.blood_bank_id || bank?.bloodBankId)
                      }
                      aria-label="Delete blood bank"
                    >
                      <img src={deleteIcon} alt="Delete" />
                    </button>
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
        <ul className="pagination">
          <li
            className={`page-item ${pagination.currentPage === 1 ? 'disabled' : ''}`}
          >
            <button
              className="page-link"
              onClick={() => handlePageChange(pagination.currentPage - 1)}
            >
              &laquo;
            </button>
          </li>

          {Array.from({ length: pagination.totalPages }, (_, i) => i + 1).map((page) => (
            <li
              key={page}
              className={`page-item ${
                pagination.currentPage === page ? 'active' : ''
              }`}
            >
              <button className="page-link" onClick={() => handlePageChange(page)}>
                {page}
              </button>
            </li>
          ))}

          <li
            className={`page-item ${
              pagination.currentPage === pagination.totalPages ? 'disabled' : ''
            }`}
          >
            <button
              className="page-link"
              onClick={() => handlePageChange(pagination.currentPage + 1)}
            >
              &raquo;
            </button>
          </li>
        </ul>
      </nav>
    </>
  )
}

export default BloodBanks
