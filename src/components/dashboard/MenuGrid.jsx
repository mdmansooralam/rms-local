import React, { useMemo } from "react";
import { Row, Col, Card, Button } from "react-bootstrap";
import MenuData from "../../data/dashbord/MenuData";
import { BsDash,  BsPlus } from "react-icons/bs";

const MenuGrid = ({ category = "Main course", getQty, onAdd, onRemove }) => {
    const list = useMemo(() => {
        const c = category.toLowerCase();
        return MenuData.filter((m) => m.category.toLowerCase() === c && m.status === "active");
    }, [category]);

    return (
        <Row className=" row-gap-3" >
            {list.map((item) => {
                const count = getQty ? getQty(item.id) : 0;

                return (
                    <Col key={item.id} md={6} xl={4} >
                        <Card className="border-0 shadow-sm rounded p-3 h-100" style={{ minWidth: 0 }}>
                            <div className="d-flex  ">
                                <Card.Img
                                    src={item.image}
                                    alt={item.title}
                                    className="rounded-3 me-3"
                                    style={{ width: 84, height: 84, objectFit: "cover", flex: "0 0 auto" }}
                                />
                                <div className="flex-grow-1" style={{ minWidth: 0 }}>
                                    <h6 className="fw-semibold mb-1">{item.title}</h6>
                                    <p className="fs-body text-neutral-300  mb-8" style={{ lineHeight: 1.3 }}>
                                        {item.description}
                                    </p>
                                    <div className="fs-body text-neutral-400">
                                        {item.stock} Available • {item.sold} Sold
                                    </div>
                                </div>
                            </div>

                            <div className="d-flex align-items-center justify-content-between mt-3">
                                <h6 className="fw-bold mb-0">${item.price.toFixed(2)}</h6>

                                <div className="d-flex align-items-center">
                                    <Button
                                        variant="light"
                                        className="rounded-circle d-flex align-items-center justify-content-center p-3 "
                                        onClick={() => onRemove?.(item.id)}
                                        disabled={count === 0}
                                    >
                                        <BsDash />
                                    </Button>
                                    <span className="fw-bold mx-3" style={{ minWidth: 12, textAlign: "center" }}>
                                        {count}
                                    </span>
                                    <Button
                                        variant={count > 0 ? "primary" : "light"}
                                        className={` d-flex align-items-center justify-content-center rounded-circle p-3 ${count === 0 ? "border" : ""}`}
                                        onClick={() => onAdd?.(item)}
                                    >
                                        <BsPlus />
                                    </Button>
                                </div>
                            </div>
                        </Card>
                    </Col>
                );
            })}
        </Row>
    );
};

export default MenuGrid;
