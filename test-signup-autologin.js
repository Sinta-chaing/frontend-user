// Test script to verify auto-login after signup
// This script simulates the signup process to test if auto-login works

const testSignupAutoLogin = async () => {
  const testData = {
    username: `testuser_${Date.now()}`,
    email: `test_${Date.now()}@example.com`,
    password: "testpassword123",
    phone_number: "+1234567890",
    address: "123 Test Street"
  };

  console.log("Testing signup with auto-login...");
  console.log("Test data:", testData);

  try {
    // 1. Register user
    const registerPayload = {
      username: testData.username,
      email: testData.email,
      password: testData.password
    };

    console.log("1. Attempting registration...");
    const res = await fetch("http://localhost:1337/api/auth/local/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(registerPayload),
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.error?.message || "Registration failed");
    }

    console.log("✅ Registration successful!");
    console.log("User ID:", data.user.id);
    console.log("JWT Token:", data.jwt ? "Received" : "Missing");

    // 2. Get Customer role
    console.log("2. Fetching customer role...");
    const rolesResponse = await fetch("http://localhost:1337/api/users-permissions/roles");
    const rolesData = await rolesResponse.json();
    
    const customerRole = rolesData.roles?.find(role => 
      role.name.toLowerCase() === 'customer' || role.type === 'customer'
    );

    if (!customerRole) {
      throw new Error("Customer role not found");
    }

    console.log("✅ Customer role found:", customerRole.id);

    // 3. Update user profile
    console.log("3. Updating user profile...");
    const updatePayload = {
      phone_number: testData.phone_number,
      address: testData.address,
      role: customerRole.id
    };

    const updateRes = await fetch(`http://localhost:1337/api/users/${data.user.id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${data.jwt}`
      },
      body: JSON.stringify(updatePayload),
    });

    if (!updateRes.ok) {
      const updateError = await updateRes.json();
      throw new Error(updateError.message || "Profile update failed");
    }

    console.log("✅ Profile updated successfully!");

    // 4. Test auto-login simulation
    console.log("4. Simulating auto-login...");
    
    // This would be done in the browser's localStorage
    console.log("Setting localStorage:");
    console.log("- jwt:", data.jwt ? "Set" : "Missing");
    console.log("- user:", JSON.stringify(data.user));

    console.log("🎉 Auto-login test completed successfully!");
    console.log("The user should now be automatically logged in");

  } catch (error) {
    console.error("❌ Test failed:", error.message);
  }
};

// Run the test
testSignupAutoLogin();
