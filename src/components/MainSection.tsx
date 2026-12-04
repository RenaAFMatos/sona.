function MainSection() {
    return (
        <main>
            <div className="m-auto max-w-334 px-12 py-18 grid grid-cols-[1fr_auto] gap-4">
                <div>
                    <h1 className="text-white text-3xl font-standard">
                        Your workspace<span className="text-green font-standard">.</span>
                    </h1>
                    <p className="text-grey text-sm font-standard">
                        Focus mode with atmosphere
                    </p>
                </div>
                <div className="col-2 w-fit flex items-end justify-around gap-2">
                    <p className="text-grey font-standard text-xs">X sounds active</p>
                    <button className="text-grey text-xs font-standard hover:cursor-pointer">↩ Reset Sounds</button>
                    <button className="text-grey text-xs font-standard hover:cursor-pointer">Save mix</button>
                </div>
            </div>
        </main>
    );
}

export default MainSection;
