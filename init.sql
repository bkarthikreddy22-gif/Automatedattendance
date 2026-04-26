CREATE TABLE students (
    student_id INTEGER PRIMARY KEY,
    name TEXT NOT NULL
);

CREATE TABLE attendance (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    student_id INTEGER,
    name TEXT,
    date TEXT,
    time TEXT
);

INSERT INTO students (student_id, name) VALUES (1, 'Ramesh');
INSERT INTO students (student_id, name) VALUES (2, 'Sita');