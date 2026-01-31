const college ={
    name: "BGC",
    class: ["Inter", "Honours", "Degree", "Master", "BOU"],
    "honours/degree": {
        department: "Managesment",
        degree: {
            science: "BSC",
            art: "BA",
            business: "BBS",
        }
    }
}
delete college.name;
console.log(college.class[4]="I Love you");
const humanits = college["honours/degree"].degree.art = "ba";
console.log(college);
console.log(college["honours/degree"]);
console.log(college["honours/degree"].degree.art);
