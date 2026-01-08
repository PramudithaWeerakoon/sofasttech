import { Hero } from "../../components/shared/Hero";
import { PageSection } from "../../components/shared/PageSection";

export const Terms = () => {
    return (
        <main className="pt-[92px]">
            <Hero
                subtitle="Legal"
                title="Terms & Conditions"
                description="Please read these terms and conditions carefully before using our services."
            />

            <PageSection backgroundColor="bg-white">
                <div className="max-w-4xl mx-auto space-y-8">
                    <div>
                        <p className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e]/70 text-base mb-6">
                            Last updated: January 8, 2026
                        </p>
                        <p className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e]/70 text-lg leading-relaxed">
                            These Terms and Conditions ("Terms") govern your use of Sofast Tech's services and website. By accessing or using our services, you agree to be bound by these Terms. If you disagree with any part of these Terms, you may not access our services.
                        </p>
                    </div>

                    <div>
                        <h2 className="[font-family:'Poppins',Helvetica] font-bold text-[#16205e] text-2xl mb-4">
                            1. Services
                        </h2>
                        <p className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e]/70 text-base leading-relaxed mb-3">
                            Sofast Tech provides software development, consulting, and related technology services. The specific scope, deliverables, timelines, and pricing for each project will be outlined in a separate Statement of Work (SOW) or service agreement.
                        </p>
                        <ul className="list-disc list-inside space-y-2 ml-4">
                            <li className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e]/70 text-base">We reserve the right to modify or discontinue services at any time</li>
                            <li className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e]/70 text-base">Service availability may vary based on technical requirements</li>
                            <li className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e]/70 text-base">Additional terms may apply for specific services</li>
                        </ul>
                    </div>

                    <div>
                        <h2 className="[font-family:'Poppins',Helvetica] font-bold text-[#16205e] text-2xl mb-4">
                            2. Client Responsibilities
                        </h2>
                        <p className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e]/70 text-base leading-relaxed mb-3">
                            As a client, you agree to:
                        </p>
                        <ul className="list-disc list-inside space-y-2 ml-4">
                            <li className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e]/70 text-base">Provide accurate and complete information required for project execution</li>
                            <li className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e]/70 text-base">Respond to requests for information or approvals in a timely manner</li>
                            <li className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e]/70 text-base">Ensure you have the necessary rights and permissions for all materials provided</li>
                            <li className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e]/70 text-base">Make timely payments as outlined in the service agreement</li>
                            <li className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e]/70 text-base">Comply with all applicable laws and regulations</li>
                        </ul>
                    </div>

                    <div>
                        <h2 className="[font-family:'Poppins',Helvetica] font-bold text-[#16205e] text-2xl mb-4">
                            3. Intellectual Property Rights
                        </h2>
                        <div className="space-y-4">
                            <div>
                                <h3 className="[font-family:'Poppins',Helvetica] font-semibold text-[#16205e] text-xl mb-2">
                                    Client-Owned IP
                                </h3>
                                <p className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e]/70 text-base leading-relaxed">
                                    Upon full payment, you will own the intellectual property rights to custom software and deliverables specifically created for your project, subject to any third-party licenses and our retained rights.
                                </p>
                            </div>

                            <div>
                                <h3 className="[font-family:'Poppins',Helvetica] font-semibold text-[#16205e] text-xl mb-2">
                                    Our Retained Rights
                                </h3>
                                <p className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e]/70 text-base leading-relaxed">
                                    We retain ownership of our pre-existing intellectual property, tools, methodologies, and any general knowledge or skills gained during the project. We reserve the right to use project work for portfolio and marketing purposes, subject to confidentiality agreements.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div>
                        <h2 className="[font-family:'Poppins',Helvetica] font-bold text-[#16205e] text-2xl mb-4">
                            4. Payment Terms
                        </h2>
                        <ul className="list-disc list-inside space-y-2 ml-4">
                            <li className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e]/70 text-base">Payment schedules will be outlined in the service agreement</li>
                            <li className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e]/70 text-base">Late payments may incur additional fees and service suspension</li>
                            <li className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e]/70 text-base">All prices are exclusive of applicable taxes unless stated otherwise</li>
                            <li className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e]/70 text-base">Refund policies are outlined in individual service agreements</li>
                        </ul>
                    </div>

                    <div>
                        <h2 className="[font-family:'Poppins',Helvetica] font-bold text-[#16205e] text-2xl mb-4">
                            5. Confidentiality
                        </h2>
                        <p className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e]/70 text-base leading-relaxed">
                            Both parties agree to maintain confidentiality of proprietary information shared during the course of our business relationship. This obligation continues beyond the termination of services. We implement reasonable security measures to protect confidential information and will not disclose it to third parties without prior written consent, except as required by law.
                        </p>
                    </div>

                    <div>
                        <h2 className="[font-family:'Poppins',Helvetica] font-bold text-[#16205e] text-2xl mb-4">
                            6. Warranties and Disclaimers
                        </h2>
                        <div className="space-y-4">
                            <div>
                                <h3 className="[font-family:'Poppins',Helvetica] font-semibold text-[#16205e] text-xl mb-2">
                                    Our Warranties
                                </h3>
                                <p className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e]/70 text-base leading-relaxed">
                                    We warrant that services will be performed in a professional and workmanlike manner consistent with industry standards. Specific warranty periods for deliverables will be outlined in the service agreement.
                                </p>
                            </div>

                            <div>
                                <h3 className="[font-family:'Poppins',Helvetica] font-semibold text-[#16205e] text-xl mb-2">
                                    Disclaimer
                                </h3>
                                <p className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e]/70 text-base leading-relaxed">
                                    EXCEPT AS EXPRESSLY PROVIDED, SERVICES ARE PROVIDED "AS IS" WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, OR NON-INFRINGEMENT.
                                </p>
                            </div>
                        </div>
                    </div>

                    <div>
                        <h2 className="[font-family:'Poppins',Helvetica] font-bold text-[#16205e] text-2xl mb-4">
                            7. Limitation of Liability
                        </h2>
                        <p className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e]/70 text-base leading-relaxed mb-3">
                            TO THE MAXIMUM EXTENT PERMITTED BY LAW:
                        </p>
                        <ul className="list-disc list-inside space-y-2 ml-4">
                            <li className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e]/70 text-base">Our total liability shall not exceed the fees paid for the specific service giving rise to the liability</li>
                            <li className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e]/70 text-base">We shall not be liable for indirect, incidental, special, consequential, or punitive damages</li>
                            <li className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e]/70 text-base">We are not responsible for losses resulting from your failure to protect passwords or access credentials</li>
                        </ul>
                    </div>

                    <div>
                        <h2 className="[font-family:'Poppins',Helvetica] font-bold text-[#16205e] text-2xl mb-4">
                            8. Termination
                        </h2>
                        <p className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e]/70 text-base leading-relaxed mb-3">
                            Either party may terminate services under the following conditions:
                        </p>
                        <ul className="list-disc list-inside space-y-2 ml-4">
                            <li className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e]/70 text-base">For convenience with written notice as specified in the service agreement</li>
                            <li className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e]/70 text-base">For cause if the other party breaches material terms and fails to cure within 30 days</li>
                            <li className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e]/70 text-base">Immediately if the other party becomes insolvent or files for bankruptcy</li>
                        </ul>
                        <p className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e]/70 text-base leading-relaxed mt-3">
                            Upon termination, you must pay for all services rendered up to the termination date.
                        </p>
                    </div>

                    <div>
                        <h2 className="[font-family:'Poppins',Helvetica] font-bold text-[#16205e] text-2xl mb-4">
                            9. Dispute Resolution
                        </h2>
                        <p className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e]/70 text-base leading-relaxed">
                            In the event of any dispute arising from these Terms, both parties agree to first attempt resolution through good faith negotiation. If negotiation fails, disputes  shall be resolved through binding arbitration in accordance with the rules of the American Arbitration Association. The arbitration shall take place in Colombo, Sri Lanka, and be conducted in English.
                        </p>
                    </div>

                    <div>
                        <h2 className="[font-family:'Poppins',Helvetica] font-bold text-[#16205e] text-2xl mb-4">
                            10. Governing Law
                        </h2>
                        <p className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e]/70 text-base leading-relaxed">
                            These Terms shall be governed by and construed in accordance with the laws of Sri Lanka, without regard to its conflict of law provisions. You agree to submit to the exclusive jurisdiction of the courts located in Colombo, Sri Lanka for any disputes.
                        </p>
                    </div>

                    <div>
                        <h2 className="[font-family:'Poppins',Helvetica] font-bold text-[#16205e] text-2xl mb-4">
                            11. Changes to Terms
                        </h2>
                        <p className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e]/70 text-base leading-relaxed">
                            We reserve the right to modify these Terms at any time. We will notify you of any changes by posting the new Terms on this page and updating the "Last updated" date. Your continued use of services after such modifications constitutes acceptance of the updated Terms.
                        </p>
                    </div>

                    <div>
                        <h2 className="[font-family:'Poppins',Helvetica] font-bold text-[#16205e] text-2xl mb-4">
                            12. Contact Information
                        </h2>
                        <p className="[font-family:'Poppins',Helvetica] font-normal text-[#16205e]/70 text-base leading-relaxed mb-3">
                            For questions about these Terms, please contact us:
                        </p>
                        <div className="bg-gray-50 rounded-xl p-6 space-y-2">
                            <p className="[font-family:'Poppins',Helvetica] font-semibold text-[#16205e] text-base">Email: legal@sofasttech.com</p>
                            <p className="[font-family:'Poppins',Helvetica] font-semibold text-[#16205e] text-base">Phone: +94 713249222</p>
                            <p className="[font-family:'Poppins',Helvetica] font-semibold text-[#16205e] text-base">Address: Level 35, World Trade Center, Colombo 01, Sri Lanka</p>
                        </div>
                    </div>
                </div>
            </PageSection>
        </main>
    );
};
