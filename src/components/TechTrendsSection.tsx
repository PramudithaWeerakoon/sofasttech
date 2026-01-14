import { IconDeviceDesktop, IconBrandAndroid, IconBrandApple, IconWifi, IconDeviceWatch, IconDeviceTv, IconCheck } from "@tabler/icons-react";

export const TechTrendsSection = () => {
    const services = [
        "Application Development",
        "BI Consulting and Implementation",
        "Machine and Deep Learning",
        "Data Quality Management"
    ];

    const techIcons = [
        { name: "WEB", icon: IconDeviceDesktop },
        { name: "ANDROID", icon: IconBrandAndroid },
        { name: "IOS", icon: IconBrandApple },
        { name: "IOT", icon: IconWifi },
        { name: "WEARABLES", icon: IconDeviceWatch },
        { name: "TV", icon: IconDeviceTv },
    ];

    return (
        <section className="relative py-20 lg:py-32 overflow-hidden">
            {/* Main Background Image - Covers Entire Section */}
            <div className="absolute inset-0 z-0">
                <img
                    src="/bg-s1-home4.jpg"
                    alt="Background"
                    className="w-full h-full object-cover"
                />
                {/* Gradient Overlay: Dark on Left, fading to transparent on Right */}

            </div>

            {/* Decorative Geometric Shapes on Left */}
            <div className="absolute inset-y-0 left-0 w-1/2 z-0 pointer-events-none overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-[#00d4ff]/10 to-transparent skew-x-12 origin-top-left -ml-20"></div>
                {/* Blue Triangle Accent */}
                <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-[#00d4ff]/20 to-transparent blur-3xl"></div>
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-8 lg:px-16 xl:px-24">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

                    {/* Left - Content */}
                    <div className="flex flex-col justify-center">
                        <p className="text-white/80 font-bold text-sm tracking-wider uppercase mb-4 pl-1 border-l-4 border-[#00d4ff]">
                            TECHNOLOGY INDEX
                        </p>
                        <h2 className="[font-family:'Poppins',Helvetica] font-bold text-white text-3xl lg:text-4xl xl:text-5xl tracking-tight leading-tight mb-6">
                            Improve and Innovate
                            <br />
                            with the Tech Trends
                        </h2>
                        <p className="[font-family:'Poppins',Helvetica] font-normal text-gray-300 text-base lg:text-lg mb-10 leading-relaxed max-w-lg">
                            Our team can assist you in transforming your business through
                            latest tech capabilities to stay ahead of the curve.
                        </p>

                        <div className="space-y-4">
                            {services.map((service, index) => (
                                <div key={index} className="flex items-center gap-3">
                                    <div className="flex-shrink-0">
                                        <IconCheck size={20} className="text-[#00d4ff]" stroke={3} />
                                    </div>
                                    <span className="text-gray-200 font-medium text-base lg:text-lg">
                                        {service}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right - Tech Grid */}
                    <div className="w-full">
                        <div className="grid grid-cols-3 border-t border-l border-white/20">
                            {techIcons.map((item, index) => {
                                const Icon = item.icon;
                                return (
                                    <div
                                        key={index}
                                        className="border-r border-b border-white/20 flex flex-col items-center justify-center p-8 aspect-square hover:bg-[#00d4ff]/30 transition-colors duration-300 group/item"
                                    >
                                        <Icon
                                            size={40}
                                            stroke={1.5}
                                            className="text-[#00d4ff] mb-4 group-hover/item:scale-110 transition-transform duration-300"
                                        />
                                        <span className="text-white font-bold text-sm tracking-uppercase text-center">
                                            {item.name}
                                        </span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};
