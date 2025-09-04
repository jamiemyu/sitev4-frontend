import React from 'react';

interface LoadingProps {
    color: string;
}

const Loading: React.FC<LoadingProps> = ({ color }) => {
    const DotsSpinner = () => {
        return (
            <div className="flex h-[25vh] space-x-1 justify-center items-center">
                <div
                    className="h-2 w-2 rounded-full animate-bounce"
                    style={{
                        backgroundColor: color,
                        animationDelay: '0ms'
                    }}
                ></div>
                <div
                    className="h-2 w-2 rounded-full animate-bounce"
                    style={{
                        backgroundColor: color,
                        animationDelay: '150ms'
                    }}
                ></div>
                <div
                    className="h-2 w-2 rounded-full animate-bounce"
                    style={{
                        backgroundColor: color,
                        animationDelay: '300ms'
                    }}
                ></div>
            </div>
        );
    };

    return (
        <div className="relative">
            <DotsSpinner />
        </div>
    );
};

export default Loading;