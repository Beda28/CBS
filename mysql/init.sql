CREATE TABLE DEPARTMENT (
    id   INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(15)        NOT NULL UNIQUE
);

CREATE TABLE POSITION (
    id     INT AUTO_INCREMENT PRIMARY KEY,
    dep_id INT         NOT NULL,
    name   VARCHAR(15) NOT NULL,
    level  INT         NOT NULL,
    
    FOREIGN KEY (dep_id) REFERENCES DEPARTMENT(id)
);

CREATE TABLE EMPLOYEE (
    id     int AUTO_INCREMENT PRIMARY KEY,
    name   VARCHAR(10) NOT NULL,
    dep_id INT         NOT NULL,
    pos_id INT         NOT NULL,
    salary INT         NOT NULL,
    join_d DATE        NOT NULL,

    FOREIGN KEY (dep_id) REFERENCES DEPARTMENT(id),
    FOREIGN KEY (pos_id) REFERENCES `POSITION`(id)
);