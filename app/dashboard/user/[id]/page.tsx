const userDetails =async ({ params }: { params: { id: string } }) => {const { id } = await params;

  return (
    <div>
     <h1>showing Details #{id}</h1> 
    </div>
  )
}

export default userDetails
