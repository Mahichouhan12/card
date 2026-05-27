import React from 'react'
import Image from "next/image";
import Link from "next/link";
const page = () => {
  return (
    <>
      <div className='pat'>
        <div className='bg-image'>
          <div className='fadeInLeftSlow '>

            <Image
              src="/images/ganesha.png"
              alt="Banner Image"
              width={1000}
              height={1000}
            />
            <div className='anchor'>
              <Link href="next">next page</Link>
            </div>
          </div>
          <div className='main'>
            <div className='slideInUp  '>
              <div className='head2'>
                <h2>Wedding Invitation Card.....</h2>
              </div>
              <div className='head'>
                <h2>Ahemji</h2>
                <h2>Weds</h2>
                <h2>Gopi Ben</h2>
              </div>
            </div>
            <div className='slideInUp  '>
              <div className='date'>
                <div className='bor'>
                  <h2>Monday</h2>
                </div>
                <div className='date2'>
                  <h2>March</h2>
                  <h2>20</h2>
                  <h2>2026</h2>
                </div>
                <div className='bor'>
                  <h2>At 10 PM</h2>
                </div>
              </div>
            </div>
            <div className='fadeInLeftSlow '>

              <Image
                src="/images/couple.png"
                alt=""
                width={800}
                height={800}
              />

            </div>

          </div>
        </div>
      </div>
    </>
  )
}

export default page