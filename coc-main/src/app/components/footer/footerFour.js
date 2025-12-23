import React from "react";
import Link from "next/link";
import Image from "next/image";
import { LuSearch, FaLinkedinIn, BiLogoFacebook, AiOutlineInstagram, RiTwitterXFill, IoIosArrowForward, FaWhatsapp, FiYoutube } from "../../assets/icons/vander"

export default function FooterFour() {
    return (
        <>
            <footer className="footer bg-footer">
                <div className="container">
                    <div className="row">
                        <div className="col-12">
                            <div className="footer-py-60 pb-0">
                                <div className="row justify-content-center">
                                    <div className="col-lg-6 col-12 mb-0 mb-md-4 pb-0 pb-md-2 text-center">
                                        <Link href="https://adityauniversity.in/" className="logo-footer">
                                            <img src='/images/au (2).webp' alt="" />
                                        </Link>
                                        {/* <p className="mt-4" style={{ textAlign: 'justify' }}>Aditya University opens the doors to a world of possibilities, where education transcends boundaries and empowers you to shape your future.</p> */}
                                        <ul className="list-unstyled social-icon foot-social-icon mb-0 mt-4">
                                            <li className="list-inline-item"><Link href="https://www.linkedin.com/school/adityauniversity/" target="_blank" className="rounded"><FaLinkedinIn /></Link></li>
                                            <li className="list-inline-item"><Link href="https://wa.me/919989776661" target="_blank" className="rounded"><FaWhatsapp /></Link></li>
                                            <li className="list-inline-item"><Link href="https://x.com/adityauniv" target="_blank" className="rounded"><RiTwitterXFill /></Link></li>
                                            <li className="list-inline-item"><Link href="https://www.instagram.com/aditya_university/" target="_blank" className="rounded"><AiOutlineInstagram /></Link></li>
                                            <li className="list-inline-item"><Link href="https://www.youtube.com/@adityauniversity" target="_blank" className="rounded"><FiYoutube /></Link></li>
                                            <li className="list-inline-item"><Link href="https://www.facebook.com/adityauniversity" target="_blank" className="rounded"><BiLogoFacebook /></Link></li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* <div className="footer-py-30 pb-0 pt-0 footer-bar bg-footer">
                    <div className="container">
                        <div className="row align-items-center">
                            <div className="col">
                                <div className="text-center">
                                    <p className="mb-0 text-muted">{new Date().getFullYear()} © Copyright AGEC. All Rights Reserved,
                                        Powered By <Link href="https://technicalhub.io/" target="_blank" className="text-reset"><img style={{ width: "20%" }} src="/images/newlogo_thub.8dc6f58c03be1c7345cb.webp" alt="TechnicalHub" /></Link></p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div> */}
            </footer>
        </>
    )
}