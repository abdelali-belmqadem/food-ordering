


function MainHeading({title , subtitle}: {title: string; subtitle?: string }) {
    return ( 
<>
        { subtitle &&( <span className="uppercase text-accent font-semibold leading-4">{subtitle}</span>)}
        <h2   className="text-primary font-bold text-4xl italic text-center"       >  {title} </h2>
</>  );
}

export default MainHeading;