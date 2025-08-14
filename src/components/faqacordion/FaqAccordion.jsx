import React, { useState } from 'react';
import './faqAccordion.css';
import { faqData } from '../../assets/assets'; // Assuming faqData is imported from a separate file


const FaqAccordion = () => {
    const [openIndex, setOpenIndex] = useState(null);

    const toggleAccordion = idx => {
        setOpenIndex(openIndex === idx ? null : idx);
    };

    return (
        <div>
            <div className="faq_accordion">
                <div className="top">
                    <h3>Frequently Asked Questions</h3>
                    <p>Preventive and corrective maintenance to reduce equipment downtime and ensure patient safety.</p>
                </div>
                <div className="bottom">
                    {faqData.map((item, idx) => (
                        <div key={idx} className="faq_item">
                            <button
                                className="faq_question"
                                onClick={() => toggleAccordion(idx)}
                                aria-expanded={openIndex === idx}
                            >
                                {item.question}
                            </button>
                            <div
                                className={`faq_answer${openIndex === idx ? ' open' : ''}`}
                                style={{
                                    maxHeight: openIndex === idx ? '200px' : '0'
                                }}
                            >
                                <p>{item.answer}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default FaqAccordion