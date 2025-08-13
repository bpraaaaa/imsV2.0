
insert into user (role, l_name, pass, email) values('admin', 'Admin', 'adminpass', 'admin@pes.com');
insert into user (role, f_name, l_name, pass, email) values('teacher', 'R', 'More', 'mpass', 'rm@pes.com');
insert into user (role, f_name, l_name, pass, email) values('teacher', 'Rahul', 'Lokhande', 'lpass', 'rl@pes.com');
insert into user (role, f_name, l_name, pass, email) values('teacher', 'Shubham', 'S', 'spass', 'ss@pes.com');
insert into user (role, f_name, l_name, pass, email) values('student', 'Prasad', 'Bandagale', 'ppass', 'pb@pes.com');
insert into user (role, f_name, l_name, pass, email) values('student', 'Deva', 'K', 'dpass', 'dk@pes.com');
insert into user (role, f_name, l_name, pass, email) values('student', 'Rahul', 'Gupta', 'rpass', 'rg@pes.com');
insert into user (role, f_name, l_name, pass, email) values('student', 'Ayush', 'S', 'apass', 'as@pes.com');
insert into user (role, f_name, l_name, pass, email) values('student', 'Mohit', 'Rasane', 'mpass', 'mr@pes.com');
insert into user (role, f_name, l_name, pass, email) values('student', 'Neha', 'Rasane', 'npass', 'nr@pes.com');

insert into project (supervisor, proj_status, proj_name) values (2, 'started', 'Blockchain');
insert into project (supervisor, proj_status, proj_name) values (3, 'planned', 'AI Agent');
insert into project (supervisor, proj_status, proj_name) values (4, 'ended', 'Web scrapper');

insert into proj_to_studs_join (child_stud_id, owner_proj_id) values (5,1);
insert into proj_to_studs_join values (6,1);
insert into proj_to_studs_join values (7,1);
insert into proj_to_studs_join values (8,1);
insert into proj_to_studs_join values (6,2);
insert into proj_to_studs_join values (7,2);
insert into proj_to_studs_join values (8,2);
insert into proj_to_studs_join values (9,2);
insert into proj_to_studs_join values (7,3);
insert into proj_to_studs_join values (8,3);
insert into proj_to_studs_join values (9,3);
insert into proj_to_studs_join values (10,3);

insert into attendance (project, student, att_status) values (1, 5, 'present');
insert into attendance (project, student, att_status) values (1, 6, 'absent');
insert into attendance (project, student, att_status) values (1, 7, 'leave');
insert into attendance (project, student, att_status) values (1, 8, 'present');
insert into attendance (project, student, att_status) values (2, 6, 'present');
insert into attendance (project, student, att_status) values (2, 7, 'absent');
insert into attendance (project, student, att_status) values (2, 8, 'leave');
insert into attendance (project, student, att_status) values (2, 9, 'present');
insert into attendance (project, student, att_status) values (3, 7, 'present');
insert into attendance (project, student, att_status) values (3, 8, 'leave');
insert into attendance (project, student, att_status) values (3, 9, 'absent');
insert into attendance (project, student, att_status) values (3, 10, 'present');

insert into attendance_request (attendance, req_status) values (3, 'present');
insert into attendance_request (attendance, req_status) values (6, 'present');

insert into classes (teacher, division, std) values (2, 'A', 10);
insert into classes (teacher, division, std) values (3, 'B', 10);
insert into classes (teacher, division, std) values (4, 'C', 10);

insert into class_to_studs_join (child_stud_id, owner_class_id) values (5, 1);
insert into class_to_studs_join (child_stud_id, owner_class_id) values (6, 1);
insert into class_to_studs_join (child_stud_id, owner_class_id) values (7, 2);
insert into class_to_studs_join (child_stud_id, owner_class_id) values (8,2);
insert into class_to_studs_join (child_stud_id, owner_class_id) values (9, 3);
insert into class_to_studs_join (child_stud_id, owner_class_id) values (10, 3);