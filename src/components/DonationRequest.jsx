function DonationRequest(){
    return <>
        <div className="heading-area">
            <h1 className="page-title">Donation Request</h1>
            <div className="action-area"></div>
        </div>

        <div className="container px-0">
            <div className="card">
                <div className="card-body">
                    <form>
                        <div className="container form-container">
                            <div className="row">
                                <div className="col-12">
                                    <div className="form-group">
                                        <label htmlFor="full_name">Full Name</label>
                                        <input type="text" name="full_name" id="full_name" className="form-control" placeholder="Full Name" />
                                    </div>
                                </div>

                                <div className="col-lg-6">
                                    <div className="form-group">
                                        <label htmlFor="mobile">Mobile Number</label>
                                        <input type="number" name="mobile" id="mobile" className="form-control" placeholder="Mobile Number" />
                                    </div>
                                </div>
                                <div className="col-lg-6">
                                    <div className="form-group">
                                        <label htmlFor="email">Email</label>
                                        <input type="email" name="email" id="email" className="form-control" placeholder="Email" />
                                    </div>
                                </div>

                                <div className="col-lg-6">
                                    <div className="form-group">
                                        <label htmlFor="state">State</label>
                                        <select name="state" id="state" className="form-select">
                                            <option value="">-- State --</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="col-lg-6">
                                    <div className="form-group">
                                        <label htmlFor="city">City</label>
                                        <select name="city" id="city" className="form-select">
                                            <option value="">-- City --</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="col-lg-6">
                                    <div className="form-group">
                                        <label htmlFor="blood_group">Blood Group</label>
                                        <select name="blood_group" id="blood_group" className="form-select">
                                            <option value="1">A+</option>
                                            <option value="1">A-</option>
                                            <option value="1">B+</option>
                                            <option value="1">B-</option>
                                            <option value="1">O+</option>
                                            <option value="1">O-</option>
                                            <option value="1">AB+</option>
                                            <option value="1">AB-</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="col-12">
                                    <div className="form-group">
                                        <label htmlFor="medical_condition">Medical Condition Description</label>
                                        <textarea name="medical_condition" id="medical_condition" rows="3" placeholder="Medical Condition Description" className="form-control"></textarea>
                                    </div>
                                </div>

                                <div className="col-12">
                                    <button className="btn btn-red px-5 my-4">Submit</button>
                                </div>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </>
}
export default DonationRequest