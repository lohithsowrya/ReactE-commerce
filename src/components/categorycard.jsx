import Card from 'react-bootstrap/Card';

function Categorycard({fileName,categoryName}) {
  return (
    <Card className=" text-white" style={{width:'250px',height:'200px'}}>
      <Card.Img src={`public/${fileName}`} alt="Card image" style={{width:'250px',height:'200px'}}  />
      <Card.ImgOverlay style={{background:'rgba(0,0,0,0.5)',display:"flex",justifyContent:"center",alignItems:"center"}}>
        <Card.Title style={{fontSize:"33px"}}>{categoryName}</Card.Title>
     
      </Card.ImgOverlay>
    </Card>
  );
}

export default Categorycard;