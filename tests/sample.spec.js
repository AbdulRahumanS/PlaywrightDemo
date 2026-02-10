const { test, expect } = require("@playwright/test");
const { enableCompileCache } = require("module");
const { execPath } = require("process");


test("My First test", async function({page}){
    expect(12).toBe(12);
})

test.skip("My Second Test", async function({page}){
    expect(101).toBe(100);
})
test ("My Third test", async function({page}){
    expect(2.0).toBe(2.0);
})

test("my Fourth Test", async function({page}){
    expect("Abdul Rahuman").toContain("Abdul");
    expect(true).toBeTruthy();
})

test("My Fifth Test", async function({page}){

    expect(false).toBeFalsy();
})

test("My Sixth Test", async function({page}){
    expect("Abdul Rahuman".includes("Rahuman")).toBeTruthy();
})