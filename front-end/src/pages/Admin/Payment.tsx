import React from 'react'
// import Payment from './Payment';

function Payment() {
  return (
    <div>

    <h1 className="text-3xl  font-bold text-gray-800">
  Payment 
</h1>

<p className="mb-5 text-gray-500">Review dummy monthly premium installment records</p>

<header className="flex items-center justify-between bg-sky-100 px-3 py-3 mb-3 rounded-xl border-b border-sky-200">
  {/* <!-- Left side: Page Title --> */}
  <div>
    
    <p className=" text-slate-600  ">This prototype simulates payments only. No real payment gateway is connected.</p>
  </div>

  {/* <!-- Right side: User Info & Action --> */}
  <div className="flex items-center gap-4">
   
  </div>
</header>

      <div className="overflow-x-auto rounded-2xl border border-base-300 bg-base-100">
        <table className="table w-full">
          <thead className="bg-base-200">
            <tr className="text-base font-semibold text-gray-600">
              <th>Payment ID</th>
              <th>Customer</th>
              <th>Policy</th>
              <th>Installment</th>
              <th>Amount</th>
              <th>Due date</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>PAY001</td>
              <td>Pranjal Shinde</td>
              <td>POL-2026-00025</td>
              <td>1</td>
              <td>₹600</td>
              <td>05 Oct 2026</td>
              <td>
                <span className="badge badge-success badge-soft font-semibold">
                  Success
                </span>
              </td>
            </tr>

            <tr>
              <td>PAY002</td>
              <td>Pranjal Shinde</td>
              <td>POL-2026-00025</td>
              <td>2</td>
              <td>₹600</td>
              <td>05 Nov 2026</td>
              <td>
                <span className="badge badge-warning badge-soft font-semibold">
                  Pending
                </span>
              </td>
            </tr>

            <tr>
              <td>PAY003</td>
              <td>Rahul Patil</td>
              <td>POL-2026-00018</td>
              <td>1</td>
              <td>₹300</td>
              <td>12 Oct 2026</td>
              <td>
                <span className="badge badge-success badge-soft font-semibold">
                  Success
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>






    </div>
  )
}

export default Payment