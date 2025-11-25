// import React from 'react'


// function Pricing() {
//     return ( 
//         <div className='container p-5'>
//             <div className='row p-5'>
//                 <div className=' col-4 '>
//                     <h1 className='mb-3 fs-2'>Unbeatable pricing</h1>
//                     <p>We pioneered the concept of discount broking and price transparency in India. Flat fees and no hidden charges.</p>
//                     <a href='' style={{textDecoration:"none"}}>See Pricing<i class="fa fa-arrow-right" aria-hidden="true"></i></a>
//                 </div>
//                 <div className='col-2'></div>
//                 <div className=' col-6'>
//                     <div className='row text-center'>
//                         <div className='col p-2 border'>
//                             <h1 className='mb-3'>&#8377;0</h1>
//                             <p >Free equity delivery and <br></br> direct mutual funds</p>
//                         </div>
//                         <div className='col p-2 border'>
//                             <h1 className='mb-3'>&#8377;20</h1>
//                             <p> Intraday and F&O</p>
//                         </div>
//                     </div>

//                 </div>
//             </div>
//         </div>
//      );
// }

// export default Pricing;


import React from 'react'

function Pricing() {
    return (
        <div className='container p-5'>
            <div className='row p-5'>
                {/* This column will be full width on small screens and 4/12 on medium/larger screens. */}
                <div className='col-12 col-md-4'>
                    <h1 className='mb-3 fs-2'>Unbeatable pricing</h1>
                    <p>We pioneered the concept of discount broking and price transparency in India. Flat fees and no hidden charges.</p>
                    <a href='#' style={{ textDecoration: "none" }}>See Pricing<i className="fa fa-arrow-right" aria-hidden="true"></i></a>
                </div>
                {/* The empty column for spacing is removed on small screens with `d-none d-md-block`. */}
                <div className='col-md-2 d-none d-md-block'></div>
                {/* This column will be full width on small screens and 6/12 on medium/larger screens. */}
                <div className='col-12 col-md-6 mt-4 mt-md-0'>
                    <div className='row text-center'>
                        {/* The two pricing boxes will stack on small screens and sit side-by-side on medium/larger screens. */}
                        <div className='col-12 col-sm-6 p-2 border'>
                            <h1 className='mb-3'>&#8377;0</h1>
                            <p>Free equity delivery and <br></br> direct mutual funds</p>
                        </div>
                        <div className='col-12 col-sm-6 p-2 border'>
                            <h1 className='mb-3'>&#8377;20</h1>
                            <p>Intraday and F&O</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Pricing;