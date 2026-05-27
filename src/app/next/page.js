import React from 'react'

const page = () => {
    return (
        <>
            <div className="video-container">
                <video
                    className="bg-video"
                    autoPlay
                    muted
                    loop
                    playsInline
                >
                    <source src="/images/ind.mp4" type="video/mp4" />
                </video>

                <div className="content">
                    <h1>Welcome</h1>
                    <p>Hmaari Shaadi m Zaroor Aana...</p>
                </div>
            </div>
        </>
    )
}

export default page