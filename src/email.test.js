import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { extractEmails, isValidEmail, getValidEmails, uniqueValidEmails } from "./email.js";

describe("extractEmails", () => {
    it("returns emails from member objects", () => {
        const members = [
            { name: "Alice", email: "alice@example.com" },
            { name: "Bob", email: "bob@example.com" },
        ];
        assert.deepEqual(extractEmails(members), [
            "alice@example.com",
            "bob@example.com",
        ]);
    });

    it("returns empty array for non-array input", () => {
        assert.deepEqual(extractEmails(null), []);
        assert.deepEqual(extractEmails("not-array"), []);
    });
});

describe("isValidEmail", () => {
    it("accepts valid email format", () => {
        assert.equal(isValidEmail("user@example.com"), true);
        assert.equal(isValidEmail("user+tag@example.com"), true);
        assert.equal(isValidEmail("o'brien@company.ie"), true);
        assert.equal(isValidEmail('"test"@example.com'), true);
    });

    it("rejects invalid email format", () => {
        assert.equal(isValidEmail("invalid-email"), false);
        assert.equal(isValidEmail(""), false);
        assert.equal(isValidEmail(null), false);
        assert.equal(isValidEmail("user@[999.999.999.999]"), false);
    });

    it("enforces RFC 3696 length limits", () => {
        assert.equal(isValidEmail("a".repeat(64) + "@example.com"), true);
        assert.equal(isValidEmail("a".repeat(65) + "@example.com"), false);
        assert.equal(isValidEmail("a".repeat(243) + "@example.com"), false);
    });
});

describe("getValidEmails", () => {
    it("returns only valid emails from members", () => {
        const members = [
            { name: "Alice", email: "alice@example.com" },
            { name: "Bob", email: "not-an-email" },
            { name: "Carol", email: "carol@test.org" },
        ];
        assert.deepEqual(getValidEmails(members), [
            "alice@example.com",
            "carol@test.org",
        ]);
    });

    it("returns empty array for non-array input", () => {
        assert.deepEqual(getValidEmails(undefined), []);
    });
});

describe("uniqueValidEmails", () => {
    it("returns unique valid emails from members", () => {
        const members = [
            { name: "Alice", email: "alice@example.com" },
            { name: "Bob", email: "alice@example.com" },
            { name: "Carol", email: "carol@test.org" },
            { name: "Dave", email: "invalid" },
        ];
        assert.deepEqual(uniqueValidEmails(members), [
            "alice@example.com",
            "carol@test.org",
        ]);
    });

    it("returns empty array for non-array input", () => {
        assert.deepEqual(uniqueValidEmails(null), []);
    });
});
